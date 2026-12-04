/**
 * X-Sci 9 Pro — Sơ đồ tư duy Sinh học 9 (Chương XII–XIV: Bài 42 → Bài 51)
 * Đường dẫn: data/mm-bio-2.js
 * Phong cách v1.0.2-GK-CK: Thẻ 5 nhánh • Từ khóa + Công thức + Mũi tên (→) • Trọng tâm GK/CK chuẩn SGK KNTT.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_BIO_2 = {
    b42: {
      goal: 'Mô tả cấu trúc NST ở kì giữa, phân biệt bộ NST lưỡng bội (2n) – đơn bội (n) và tính đặc trưng bộ NST loài.',
      toolkitTab: 'bio',
      branches: [
        ['1. Cấu trúc hóa học & Hình thái NST', [
          '<strong>Vị trí:</strong> Trong nhân tế bào sinh vật nhân thực • <strong>Cấu tạo:</strong> <strong>DNA + protein histone</strong>.',
          '<strong>Kì giữa phân bào (đóng xoắn cực đại, rõ nhất):</strong> NST kép = <strong>2 chromatid chị em</strong> dính tại <strong>1 tâm động</strong>.'
        ]],
        ['2. Bộ NST Lưỡng bội ($2n$) & Đơn bội ($n$)', [
          '<strong>Lưỡng bội ($2n$):</strong> Trong <strong>TB sinh dưỡng</strong> & TB sinh dục sơ khai → xếp thành từng cặp tương đồng (1 từ bố, 1 từ mẹ).',
          '<strong>Đơn bội ($n$):</strong> Trong <strong>giao tử</strong> (trứng, tinh trùng) → chỉ chứa 1 chiếc của mỗi cặp.',
          '<strong>Phân loại:</strong> NST thường (ở người: 22 cặp giống nhau 2 giới) + NST giới tính (1 cặp: XX ở nữ, XY ở nam).'
        ]],
        ['3. Hình họa NST & Mốc $2n$ các loài', [
          S('Cấu trúc NST kép kì giữa và bảng bộ NST $2n$ đặc trưng loài:', 'bio_chromosome', 'Ruồi giấm 8 • Đậu Hà Lan 14 • Ngô 20 • Cà chua & Lúa 24 • Người 46 • Gà 78')
        ]],
        ['4. Tính đặc trưng của bộ NST', [
          'Đặc trưng mỗi loài ở cả <strong>3 mặt:</strong> Số lượng • Hình dạng/kích thước • Cấu trúc (trình tự phân bố gene).',
          'Kì giữa nguyên phân của TB ($2n$): có $2n$ NST kép, $2n$ tâm động và <strong>$4n$ chromatid</strong>.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Cà chua & Lúa nước cùng $2n = 24$ nên có chung bộ NST → <strong>Chốt:</strong> Khác nhau hoàn toàn về <strong>hình dạng và cấu trúc gene</strong>.',
          '⚠️ <strong>Hay gài:</strong> Gà ($2n=78$) nhiều NST hơn Người ($2n=46$) nên tiến hóa cao hơn → <strong>Chốt:</strong> Số lượng NST <strong>KHÔNG</strong> phản ánh trình độ tiến hóa.'
        ]]
      ]
    },

    b43: {
      goal: 'So sánh Nguyên phân và Giảm phân, giải bài toán phân bào cơ bản và nêu mối liên hệ Nguyên phân – Giảm phân – Thụ tinh.',
      branches: [
        ['1. Nguyên phân (TB sinh dưỡng)', [
          '<strong>Diễn biến:</strong> Nhân đôi NST <strong>1 lần</strong> → phân bào <strong>1 lần</strong> (4 kì: Đầu → Giữa [1 hàng] → Sau → Cuối).',
          '<strong>Kết quả:</strong> 1 TB ($2n$) $\\to$ <strong>2 TB con ($2n$)</strong> giống hệt mẹ • $k$ lần NP $\\to 2^k$ TB con; NST môi trường cung cấp $= 2n(2^k - 1)$.',
          '<strong>Ứng dụng:</strong> Cơ thể lớn lên, liền vết thương, <strong>nuôi cấy mô thực vật</strong> nhân nhanh giống sạch bệnh.'
        ]],
        ['2. Giảm phân (TB sinh dục chín)', [
          '<strong>Diễn biến:</strong> Nhân đôi NST <strong>1 lần</strong> → phân bào <strong>2 lần liên tiếp</strong> (Kì giữa GP I xếp <strong>2 hàng</strong> tương đồng).',
          '<strong>Kết quả:</strong> 1 TB ($2n$) $\\to$ <strong>4 TB con ($n$)</strong> đa dạng tổ hợp NST.',
          '<strong>Tạo giao tử ở động vật:</strong> 1 TB sinh tinh $\\to$ <strong>4 tinh trùng ($n$)</strong> • 1 TB sinh trứng $\\to$ <strong>1 trứng ($n$)</strong> + 3 thể cực tiêu biến.'
        ]],
        ['3. Hình họa Đối chiếu Nguyên phân & Giảm phân', [
          S('So sánh kết quả tạo tế bào con của Nguyên phân và Giảm phân:', 'bio_mitosis_meiosis', 'Nguyên phân: 2n → 2 TB (2n) ↔ Giảm phân: 2n → 4 TB (n)')
        ]],
        ['4. Mối liên hệ Nguyên phân – Giảm phân – Thụ tinh', [
          'Giảm phân ($2n \\to n$) + Thụ tinh ($n + n \\to 2n$) → <strong>duy trì ổn định bộ $2n$ đặc trưng loài</strong>.',
          'Phân li độc lập + tổ hợp ngẫu nhiên → tạo nguồn <strong>biến dị tổ hợp</strong> cực kì phong phú.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Giảm phân gồm 2 lần phân bào nên NST nhân đôi 2 lần → <strong>Chốt:</strong> NST chỉ nhân đôi <strong>DUY NHẤT 1 LẦN</strong> trước GP I.',
          '⚠️ <strong>Hay gài:</strong> 1 TB nguyên phân 3 lần tạo $2 \\times 3 = 6$ TB con → <strong>Chốt:</strong> Tính theo lũy thừa <strong>$2^3 = 8$</strong> tế bào con.'
        ]]
      ]
    },

    b44: {
      goal: 'Viết sơ đồ cơ chế xác định giới tính ở người, phân biệt 3 kiểu NST giới tính và yếu tố ảnh hưởng phân hóa giới tính.',
      labId: 'punnett',
      branches: [
        ['1. NST giới tính & 3 kiểu phổ biến', [
          '<strong>Đực XY – Cái XX:</strong> Người, động vật có vú, ruồi giấm.',
          '<strong>Đực XX – Cái XY (ZW):</strong> Chim, ếch nhái, bò sát, bướm.',
          '<strong>Đực XO – Cái XX:</strong> Châu chấu, bọ xít (con đực ít hơn con cái 1 NST).'
        ]],
        ['2. Cơ chế xác định giới tính ở Người', [
          '$P$: Bố ($44A + XY$) $\\times$ Mẹ ($44A + XX$) → $G$: Bố cho $1(22A+X) : 1(22A+Y)$; Mẹ cho $100\\%(22A+X)$.',
          '$F_1$: <strong>$50\\%\\;(44A+XX)$ Con gái : $50\\%\\;(44A+XY)$ Con trai</strong> → tỉ lệ nam : nữ xấp xỉ $1 : 1$.',
          '<strong>Tinh trùng bố (X hay Y)</strong> quyết định giới tính con.'
        ]],
        ['3. Hình họa Sơ đồ Giới tính', [
          S('Cơ chế xác định giới tính tỉ lệ 1 : 1 ở người:', 'bio_sex_linkage', 'Bố (XY) cho 2 loại tinh trùng X, Y tỉ lệ 1:1 → quyết định giới tính con')
        ]],
        ['4. Ảnh hưởng của Môi trường & Hormone', [
          '<strong>Nhiệt độ:</strong> Trứng rùa biển ấp $> 30,3^\\circ\\text{C}$ → toàn cái; $< 27,7^\\circ\\text{C}$ → toàn đực.',
          '<strong>Hormone:</strong> Trộn methyltestosterone cho cá rô phi bột → đàn cá rô phi đơn tính đực năng suất cao.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Đã sinh 2 con gái thì lần 3 xác suất sinh con trai cao hơn $50\\%$ → <strong>Chốt:</strong> Mỗi lần thụ tinh là độc lập, xác suất luôn đúng <strong>$50\\%$</strong>.',
          '⚠️ <strong>Hay gài:</strong> Tế bào da không có NST giới tính → <strong>Chốt:</strong> Mọi tế bào sinh dưỡng có nhân đều mang đủ $44A + XX$ hoặc $44A + XY$.'
        ]]
      ]
    },

    b45: {
      goal: 'Trình bày thí nghiệm phát hiện Di truyền liên kết của Morgan, so sánh với Phân li độc lập và nêu ý nghĩa chọn giống.',
      branches: [
        ['1. Khái niệm & Cơ sở tế bào học', [
          '<strong>Di truyền liên kết:</strong> Nhóm tính trạng di truyền cùng nhau do các gene quy định chúng <strong>cùng nằm trên 1 NST</strong>.',
          '<strong>Nhóm gene liên kết:</strong> Tập hợp các gene trên cùng 1 NST → số nhóm gene liên kết của loài = bộ đơn bội <strong>$n$</strong>.'
        ]],
        ['2. Thí nghiệm Morgan trên Ruồi giấm ($2n=8$)', [
          'Lai phân tích ruồi đực $F_1$: $\\text{♂ }\\frac{BV}{bv}$ (Xám, dài) $\\times \\text{♀ }\\frac{bv}{bv}$ (Đen, cụt).',
          'Ruồi đực $F_1$ chỉ cho <strong>2 loại giao tử</strong> $\\underline{BV}, \\underline{bv}$ → đời con <strong>$1\\text{ Xám, dài} : 1\\text{ Đen, cụt}$</strong> (khác $1:1:1:1$).'
        ]],
        ['3. Hình họa Thí nghiệm Morgan', [
          S('Sơ đồ di truyền liên kết hoàn toàn trên cặp NST tương đồng:', 'bio_sex_linkage', 'Liên kết hoàn toàn: ♂ BV/bv chỉ tạo 2 giao tử → lai phân tích ra 1 : 1')
        ]],
        ['4. So sánh với Phân li độc lập & Ý nghĩa', [
          '<strong>Phân li độc lập ($AaBb$):</strong> 4 giao tử • Lai phân tích $1:1:1:1$ • $F_2$: $9:3:3:1$ (nhiều biến dị tổ hợp).',
          '<strong>Liên kết hoàn toàn ($\\frac{AB}{ab}$):</strong> 2 giao tử • Lai phân tích $1:1$ • $F_2$: $3:1$ (hạn chế biến dị tổ hợp).',
          '<strong>Ý nghĩa chọn giống:</strong> Giữ bền vững từng nhóm tính trạng quý luôn đi kèm nhau.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Viết sai tỉ lệ $F_2$ của phép lai $\\frac{Ab}{aB} \\times \\frac{Ab}{aB}$ là $3:1$ → <strong>Chốt:</strong> $\\frac{Ab}{aB} \\times \\frac{Ab}{aB}$ cho <strong>$1\\text{ trội–lặn} : 2\\text{ trội–trội} : 1\\text{ lặn–trội}$</strong>.',
          '⚠️ <strong>Hay gài:</strong> Nhầm số nhóm gene liên kết bằng $2n$ → <strong>Chốt:</strong> Số nhóm gene liên kết luôn bằng <strong>$n$</strong> (VD: Ruồi giấm $n=4$, Người $n=23$).'
        ]]
      ]
    },

    b46: {
      goal: 'Phân biệt 4 dạng đột biến cấu trúc NST và 2 dạng đột biến số lượng NST (lệch bội & đa bội) kèm ví dụ thực tiễn.',
      branches: [
        ['1. Đột biến Cấu trúc NST (4 dạng)', [
          'Trên NST gốc $[A|B|C|D|E]$: <strong>Mất đoạn</strong> ($ABDE$, hại nặng: tiếng mèo kêu) • <strong>Lặp đoạn</strong> ($ABCBCDE$, tăng amylase đại mạch).',
          '<strong>Đảo đoạn</strong> ($ADCBE$, không đổi số gene) • <strong>Chuyển đoạn</strong> (giữa 2 NST không tương đồng, VD: NST 9–22).'
        ]],
        ['2. Đột biến Lệch bội (1 hoặc vài cặp)', [
          'Thay đổi số lượng ở 1 hoặc vài cặp NST ($2n+1, 2n-1$) do cặp NST không phân li trong giảm phân.',
          '<strong>Hội chứng ở Người:</strong> <strong>Down</strong> ($2n+1=47$, 3 NST 21) • <strong>Turner</strong> ($2n-1=45$, $XO$) • <strong>Klinefelter</strong> ($2n+1=47$, $XXY$).'
        ]],
        ['3. Đột biến Đa bội (Tất cả các cặp)', [
          'Tăng nguyên lần bộ đơn bội $> 2n$ ($3n, 4n, 5n...$) → phổ biến ở thực vật, hiếm ở động vật.',
          '<strong>Đặc điểm & Ứng dụng:</strong> Cơ quan sinh dưỡng to, khỏe, năng suất cao • <strong>Đa bội lẻ ($3n$) bất thụ → quả không hạt</strong> (dưa hấu $3n$, chuối $3n$).'
        ]],
        ['4. Hình họa Tổng hợp Đột biến NST', [
          S('Phân biệt 4 dạng đột biến cấu trúc và 2 dạng đột biến số lượng NST:', 'bio_chrom_mutation', 'Cấu trúc (4 dạng) ↔ Số lượng (Lệch bội 2n±1 và Đa bội 3n, 4n)')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Xếp Hội chứng Down ($47$ NST) là đột biến đa bội → <strong>Chốt:</strong> Chỉ dư ở cặp 21 nên là <strong>lệch bội thể ba ($2n+1$)</strong>.',
          '⚠️ <strong>Hay gài:</strong> Lấy hạt từ quả dưa hấu $3n$ gieo cho vụ sau → <strong>Chốt:</strong> Dưa $3n$ không có hạt (bất thụ), mỗi vụ phải lai lại <strong>$4n \\times 2n$</strong>.'
        ]]
      ]
    },

    b47: {
      goal: 'Phân biệt bệnh – tật di truyền ở người, giải thích cơ sở di truyền của Luật HN&GĐ và nêu biện pháp phòng ngừa.',
      branches: [
        ['1. Bệnh di truyền & Tật di truyền', [
          '<strong>Bệnh di truyền (rối loạn chức năng):</strong> Do ĐB NST (Down, Turner) hoặc ĐB gene (bạch tạng, câm điếc bẩm sinh, hồng cầu hình liềm).',
          '<strong>Tật di truyền (bất thường hình thái bẩm sinh):</strong> Hở khe môi – hàm, dính ngón, thừa ngón.'
        ]],
        ['2. Cơ sở di truyền của Luật HN&GĐ Việt Nam', [
          '<strong>Cấm kết hôn cận huyết trong phạm vi 3 đời:</strong> Người cùng huyết thống dễ cùng mang allele lặn có hại → kết hôn gần làm tăng vọt tỉ lệ đồng hợp lặn $aa$ gây bệnh ($20\\text{–}30\\%$).',
          '<strong>Tuổi kết hôn (Nam $\\ge 20$, Nữ $\\ge 18$) & cấm chọn giới tính thai nhi:</strong> Đảm bảo sức khỏe sinh sản & cân bằng nam : nữ $1:1$.'
        ]],
        ['3. Biện pháp phòng ngừa & Bảo vệ vốn gene', [
          '<strong>Tiền hôn nhân & Thai kì:</strong> Khám tiền hôn nhân, tư vấn di truyền (phả hệ), sàng lọc trước sinh (siêu âm, NIPT, chọc ối).',
          '<strong>Môi trường:</strong> Tránh tác nhân đột biến (tia X, phóng xạ, dioxin, thuốc trừ sâu); phụ nữ nên hạn chế sinh con sau 35 tuổi.'
        ]],
        ['4. Bài toán phả hệ cơ bản (GK/CK)', [
          'Bố mẹ bình thường sinh con bệnh ($aa$) $\\Rightarrow$ bệnh do allele lặn trên NST thường và bố mẹ đều dị hợp <strong>$Aa \\times Aa$</strong>.',
          'Xác suất con bệnh $aa = 25\\%$ • Con trai/gái bị bệnh $= 25\\% \\times 50\\% = 12,5\\%$.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Kết hôn cận huyết trực tiếp tạo ra nhiều đột biến gene mới → <strong>Chốt:</strong> KHÔNG tạo đột biến mới, chỉ làm <strong>tăng xác suất allele lặn có hại sẵn có gặp nhau thành $aa$</strong>.',
          '⚠️ <strong>Hay gài:</strong> Bệnh bạch tạng lây qua tiếp xúc gần → <strong>Chốt:</strong> Bệnh di truyền chỉ truyền qua tế bào sinh dục (thế hệ trước → sau), <strong>không lây nhiễm</strong>.'
        ]]
      ]
    },

    b48: {
      goal: 'Nêu 4 lĩnh vực ứng dụng công nghệ di truyền (Nông nghiệp, Y học, Pháp y, Môi trường) và ý nghĩa Đạo đức sinh học.',
      branches: [
        ['1. Nông nghiệp & Môi trường', [
          '<strong>Nông nghiệp:</strong> <strong>Ngô Bt</strong> (kháng sâu đục thân) • <strong>Lúa vàng – Golden Rice</strong> (giàu $\\beta$-carotene tiền vitamin A) • cây chịu hạn/mặn.',
          '<strong>Môi trường:</strong> Tạo chủng vi khuẩn biến đổi gene phân hủy <strong>dầu tràn</strong> trên biển, xử lí chất thải độc.'
        ]],
        ['2. Y học – Dược phẩm', [
          '<strong>Insulin người từ <em>E. coli</em>:</strong> Chuyển gene insulin người vào plasmid vi khuẩn → sinh sản cực nhanh, sản lượng lớn, an toàn (nhờ tính phổ biến của mã di truyền).',
          '<strong>Hiện đại:</strong> <strong>Vaccine mRNA</strong> (tạo kháng nguyên kích thích miễn dịch) • <strong>Liệu pháp gene</strong> (CRISPR/Cas9 thay/sửa gene bệnh).'
        ]],
        ['3. Pháp y & Huyết thống', [
          '<strong>Dấu vân tay DNA + PCR:</strong> Xác định quan hệ cha – con, truy tìm thủ phạm, xác định danh tính hài cốt liệt sĩ.',
          S('Cơ sở phân tử của kĩ thuật nhân bản PCR & công nghệ gene:', 'bio_dna_rep_trans', 'PCR khuếch đại 1 đoạn DNA sau k chu kì thành 2ᵏ bản sao')
        ]],
        ['4. Đạo đức sinh học', [
          'Đánh giá lợi ích – rủi ro, đảm bảo an toàn sinh học, minh bạch ghi nhãn sản phẩm GMO, bảo mật dữ liệu DNA cá nhân.',
          '<strong>Nghiêm cấm tuyệt đối:</strong> Nhân bản vô tính người và chỉnh sửa phôi tạo "em bé thiết kế".'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Vi khuẩn <em>E. coli</em> dịch mã được gene người vì có cùng bộ NST $2n=46$ → <strong>Chốt:</strong> Do <strong>tính phổ biến của mã di truyền</strong> (mọi loài dùng chung bảng mã).',
          '⚠️ <strong>Hay gài:</strong> Anh chị em ruột bình thường có dấu vân tay DNA giống nhau 100% → <strong>Chốt:</strong> Chỉ cặp <strong>sinh đôi cùng trứng</strong> mới có hệ gene giống nhau gần như 100%.'
        ]]
      ]
    },

    b49: {
      goal: 'Nắm khái niệm Tiến hóa và phân biệt Chọn lọc nhân tạo (CLNT) với Chọn lọc tự nhiên (CLTN) qua các ví dụ kinh điển.',
      branches: [
        ['1. Khái niệm Tiến hóa sinh học', [
          '<strong>Tiến hóa:</strong> Quá trình biến đổi đặc điểm di truyền (vốn gene) của <strong>quần thể</strong> qua nhiều thế hệ → hình thành đặc điểm thích nghi & loài mới.',
          '<strong>Nguồn nguyên liệu chung của CLNT & CLTN:</strong> Các <strong>biến dị di truyền</strong> trong quần thể.'
        ]],
        ['2. Chọn lọc nhân tạo (CLNT)', [
          '<strong>Động lực:</strong> Nhu cầu kinh tế & thị hiếu <strong>con người</strong> • <strong>Tốc độ:</strong> Nhanh (vài chục – vài trăm năm).',
          '<strong>Kết quả:</strong> Tạo giống vật nuôi, cây trồng đa dạng (VD kinh điển: từ 1 loài <strong>mù tạc dại</strong> → bắp cải, súp lơ, su hào; các giống chó cảnh/gà).'
        ]],
        ['3. Chọn lọc tự nhiên (CLTN)', [
          '<strong>Động lực:</strong> Đấu tranh sinh tồn với môi trường, vật ăn thịt, dịch bệnh • <strong>Tốc độ:</strong> Lâu dài.',
          '<strong>Kết quả:</strong> Hình thành quần thể thích nghi & loài mới (VD kinh điển: <strong>Bướm sâu đo bạch dương hóa đen</strong>, <strong>Vi khuẩn kháng kháng sinh</strong>).'
        ]],
        ['4. Minh họa Tiến hóa & Chọn lọc', [
          S('Liên hệ quá trình chọn lọc trong lịch sử tiến hóa sinh giới:', 'bio_evolution_human', 'CLTN sàng lọc biến dị di truyền sẵn có → tích lũy đặc điểm thích nghi')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Thuốc kháng sinh trực tiếp tạo ra đột biến kháng thuốc ở vi khuẩn → <strong>Chốt:</strong> Đột biến kháng thuốc <strong>vốn đã có sẵn ngẫu nhiên</strong>; kháng sinh chỉ đóng vai trò <strong>tác nhân chọn lọc</strong> giữ lại chủng kháng.',
          '⚠️ <strong>Hay gài:</strong> Dùng kháng sinh chữa cảm cúm do virus hoặc tự bỏ thuốc sớm → <strong>Chốt:</strong> Kháng sinh chỉ diệt vi khuẩn; bỏ thuốc sớm làm bùng phát vi khuẩn đa kháng thuốc.'
        ]]
      ]
    },

    b50: {
      goal: 'So sánh quan điểm Lamarck – Darwin (hươu cao cổ), nắm 5 nhân tố tiến hóa hiện đại và phân biệt Tiến hóa nhỏ – lớn.',
      branches: [
        ['1. Lamarck (1809) vs Darwin (1859)', [
          '<strong>Lamarck (SAI):</strong> Hươu rướn cổ ăn lá cao → cổ dài ra và di truyền đặc điểm tập nhiễm đó cho con.',
          '<strong>Darwin (ĐÚNG):</strong> Quần thể vốn có <strong>biến dị cá thể vô hướng</strong> (cổ ngắn/cổ dài) → <strong>CLTN</strong> giữ lại con cổ dài, đào thải con cổ ngắn qua nhiều thế hệ.'
        ]],
        ['2. 5 Nhân tố tiến hóa hiện đại', [
          '<strong>(1) Đột biến:</strong> Tạo allele mới (nguyên liệu sơ cấp) • <strong>(2) Di – nhập gene:</strong> Đổi nhanh vốn gene giữa các quần thể.',
          '<strong>(3) Chọn lọc tự nhiên:</strong> Tác động trực tiếp lên <strong>kiểu hình</strong> → nhân tố <strong>DUY NHẤT định hướng tiến hóa</strong>.',
          '<strong>(4) Yếu tố ngẫu nhiên:</strong> Thiên tai, dịch bệnh làm đổi đột ngột tần số allele (có thể xóa mất allele có lợi).',
          '<strong>(5) Giao phối không ngẫu nhiên:</strong> Tự thụ phấn/cận huyết → tăng đồng hợp, giảm dị hợp.'
        ]],
        ['3. Tiến hóa nhỏ & Tiến hóa lớn', [
          '<strong>Đơn vị tiến hóa cơ bản:</strong> <strong>Quần thể</strong> (cá thể không tiến hóa).',
          '<strong>Tiến hóa nhỏ:</strong> Biến đổi tần số allele & thành phần KG trong quần thể → <strong>hình thành loài mới</strong>.',
          '<strong>Tiến hóa lớn:</strong> Quy mô rộng, thời gian địa chất dài → hình thành đơn vị <strong>trên loài</strong> (chi, họ, bộ, lớp, ngành, giới).'
        ]],
        ['4. Sơ đồ Tổng hợp Tiến hóa', [
          S('5 nhân tố tiến hóa và tiến trình phát triển sinh giới:', 'bio_evolution_human', '5 nhân tố tiến hóa: Đột biến • Di–nhập gene • CLTN • Ngẫu nhiên • GP không ngẫu nhiên')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Giao phối không ngẫu nhiên làm thay đổi tần số allele → <strong>Chốt:</strong> Đây là nhân tố <strong>DUY NHẤT KHÔNG làm đổi tần số allele</strong> ($p, q$ giữ nguyên), chỉ tăng đồng hợp, giảm dị hợp.',
          '⚠️ <strong>Hay gài:</strong> CLTN tác động trực tiếp lên kiểu gene → <strong>Chốt:</strong> CLTN tác động trực tiếp lên <strong>KIỂU HÌNH</strong>, gián tiếp làm đổi tần số allele (allele lặn có hại ẩn trong $Aa$ nên khó bị loại sạch sau 1 thế hệ).'
        ]]
      ]
    },

    b51: {
      goal: 'Trình bày 3 giai đoạn phát sinh sự sống trên Trái Đất, thí nghiệm Miller – Urey (1953) và quá trình phát sinh loài người.',
      branches: [
        ['1. Giai đoạn 1: Tiến hóa hóa học', [
          '<strong>Điều kiện sơ khai (~4,5 tỉ năm trước):</strong> Khí quyển <strong>KHÔNG có $\\ce{O2}$ tự do</strong> (giàu $\\ce{CH4, NH3, H2, H2O}$) + sấm sét, tia UV, núi lửa.',
          '<strong>Diễn biến:</strong> Chất vô cơ → hữu cơ đơn giản (amino acid, nu) → đại phân tử (protein, nucleic acid).',
          '<strong>Chứng minh thực nghiệm:</strong> Thí nghiệm <strong>Miller – Urey (1953)</strong> phóng tia lửa điện qua $\\ce{CH4, NH3, H2, H2O}$ thu được amino acid.'
        ]],
        ['2. Giai đoạn 2 & 3: Tiền sinh học → Sinh học', [
          '<strong>Tiền sinh học:</strong> Đại phân tử hữu cơ trong đại dương được màng lipid bao bọc → giọt tế bào sơ khai → tế bào sống đầu tiên.',
          '<strong>Tiến hóa sinh học:</strong> Nhân sơ đơn bào → Nhân thực đơn bào → Đa bào → Di cư từ nước <strong>lên cạn</strong> (nhờ vi khuẩn lam quang hợp tạo $\\ce{O2}$ và <strong>tầng ozone $\\ce{O3}$</strong> chắn tia UV).'
        ]],
        ['3. Quá trình phát sinh loài người', [
          '<strong>Trình tự chuẩn SGK:</strong> <em>Australopithecus</em> (đi 2 chân) → <em>Homo habilis</em> (công cụ đá) → <em>Homo erectus</em> (dáng thẳng, dùng lửa) → <em>H. neanderthalensis</em> → <strong><em>Homo sapiens</em></strong> (người hiện đại).',
          'Ở giai đoạn người hiện đại: <strong>nhân tố xã hội</strong> (lao động, tiếng nói, tư duy, giáo dục) đóng vai trò quyết định.'
        ]],
        ['4. Hình họa Phát sinh sự sống & Loài người', [
          S('3 giai đoạn phát sinh sự sống và trình tự tiến hóa loài người:', 'bio_evolution_human', 'Hóa học → Tiền sinh học → Sinh học • Australopithecus → Homo sapiens')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Con người tiến hóa trực tiếp từ tinh tinh/khỉ đang sống hiện nay → <strong>Chốt:</strong> Người và vượn người ngày nay là <strong>2 nhánh cùng tách từ 1 tổ tiên chung cổ đại</strong> đã tuyệt chủng.',
          '⚠️ <strong>Hay gài:</strong> Khí quyển sơ khai (và thí nghiệm Miller – Urey) có nhiều khí $\\ce{O2}$ → <strong>Chốt:</strong> <strong>KHÔNG có $\\ce{O2}$ tự do</strong> (có $\\ce{O2}$ sẽ oxi hóa hỏng ngay chất hữu cơ sơ khai).'
        ]]
      ]
    }
};

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_BIO_2);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_BIO_2);
  }
})();
