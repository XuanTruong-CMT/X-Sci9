/**
 * X-Sci 9 Pro — Nhóm 4, Chặng 4F: Nâng cấp Sơ đồ tư duy Sinh học 9 — Chương XII, XIII & XIV (Bài 42 → Bài 51)
 * Đường dẫn: data/mm-bio-2.js
 * Chuẩn hóa 5 nhánh/bài, nhúng trực tiếp hình họa SVG từ js/svg-bio.js & liên kết Toolkit / Mini-Lab.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_BIO_2 = {
    // ==================== CHƯƠNG XII: DI TRUYỀN NHIỄM SẮC THỂ ====================
    b42: {
      goal: 'Mô tả hình dạng, cấu trúc siêu hiển vi của nhiễm sắc thể (DNA + protein histone), phân biệt bộ NST lưỡng bội ($2n$) với đơn bội ($n$) và giải thích tính đặc trưng của bộ NST ở mỗi loài.',
      toolkitTab: 'bio',
      branches: [
        ['1. Khái niệm, Hình dạng & Cấu trúc NST', [
          '<strong>Khái niệm:</strong> Nhiễm sắc thể (NST) là cấu trúc nằm trong nhân tế bào sinh vật nhân thực, dễ bắt màu thuốc nhuộm kiềm tính, mang thông tin di truyền (chứa gene).',
          '<strong>Hình dạng (quan sát rõ nhất ở kì giữa):</strong> Gồm <strong>2 chromatid chị em</strong> gắn với nhau tại <strong>tâm động</strong>; hình dạng đặc trưng (hình hạt, hình que, chữ V, chữ J...).',
          '<strong>Cấu trúc hóa học:</strong> Mỗi NST cấu tạo từ <strong>1 phân tử DNA</strong> xoắn quanh các khối <strong>protein histone</strong> (tạo nên chuỗi nucleosome → sợi chất nhiễm sắc → đóng xoắn cực đại thành NST).'
        ]],
        ['2. Bộ NST Lưỡng bội ($2n$) & Đơn bội ($n$)', [
          '<strong>Bộ NST lưỡng bội ($2n$):</strong> Tồn tại trong <strong>tế bào sinh dưỡng (soma)</strong> và tế bào sinh dục sơ khai; các NST xếp thành <strong>từng cặp tương đồng</strong> (1 chiếc có nguồn gốc từ bố, 1 chiếc từ mẹ).',
          '<strong>Bộ NST đơn bội ($n$):</strong> Tồn tại trong <strong>giao tử</strong> (trứng, tinh trùng); chỉ chứa 1 NST của mỗi cặp tương đồng.',
          '<strong>Bộ NST đặc trưng một số loài (SGK):</strong> Người $2n = 46$; Tinh tinh $2n = 48$; Gà/Chó $2n = 78$; Ruồi giấm $2n = 8$; Đậu Hà Lan $2n = 14$; Ngô $2n = 20$; Cà chua & Lúa nước $2n = 24$.'
        ]],
        ['3. Hình họa Cấu trúc NST & Bộ 2n / n', [
          S('Cấu tạo NST kép ở kì giữa (2 chromatid gắn tâm động) và phân biệt bộ NST lưỡng bội ($2n$) với đơn bội ($n$):', 'bio_chromosome', 'Cấu trúc NST kép (DNA + Histone) và bảng bộ NST đặc trưng loài')
        ]],
        ['4. Phân loại NST & Tra cứu nhanh', [
          '<strong>NST thường (Autosome):</strong> Giống nhau ở cả giới đực và giới cái (ở người có 22 cặp NST thường = $44A$).',
          '<strong>NST giới tính:</strong> Khác nhau giữa giới đực và cái, thường gồm 1 cặp (ở người: nữ $XX$, nam $XY$). Dùng <strong>Toolkit Tab 4</strong> để tra nhanh bảng $2n$ các loài.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy Cà chua & Lúa nước cùng $2n = 24$:</strong> Tuy cùng số lượng 24 NST nhưng chúng <strong>KHÔNG có chung bộ NST</strong> vì khác nhau về <strong>hình dạng, kích thước và cấu trúc gene</strong> trên NST.',
          '⚠️ <strong>Bẫy số lượng NST vs trình độ tiến hóa:</strong> Số lượng NST $2n$ nhiều hơn không đồng nghĩa với sinh vật tiến hóa cao hơn (VD: gà $2n = 78$, người $2n = 46$).'
        ]]
      ]
    },

    b43: {
      goal: 'Phân biệt diễn biến, kết quả và ý nghĩa sinh học của Nguyên phân và Giảm phân; giải thích cơ chế ổn định bộ NST $2n$ qua các thế hệ và tạo biến dị tổ hợp.',
      branches: [
        ['1. Nguyên phân (Phân bào nguyên nhiễm)', [
          '<strong>Đối tượng:</strong> Xảy ra ở <strong>tế bào sinh dưỡng</strong> và tế bào sinh dục sơ khai.',
          '<strong>Cơ chế & Kết quả:</strong> NST nhân đôi <strong>1 lần</strong>, phân bào <strong>1 lần</strong> (4 kì: Kì đầu → Kì giữa xếp 1 hàng → Kì sau tách chromatid → Kì cuối). Từ 1 tế bào mẹ ($2n$) tạo ra <strong>2 tế bào con ($2n$)</strong> có bộ NST giống hệt nhau và giống mẹ.',
          '<strong>Công thức:</strong> 1 tế bào nguyên phân $k$ lần liên tiếp tạo <strong>$2^k$ tế bào con</strong>.',
          '<strong>Ý nghĩa & Ứng dụng:</strong> Giúp cơ thể đa bào lớn lên, thay thế tế bào già/chết; là cơ sở của sinh sản vô tính và công nghệ <strong>nuôi cấy mô thực vật</strong> nhân nhanh giống sạch bệnh.'
        ]],
        ['2. Giảm phân (Phân bào giảm nhiễm)', [
          '<strong>Đối tượng:</strong> Xảy ra ở <strong>tế bào sinh dục chín</strong> (tạo giao tử).',
          '<strong>Cơ chế & Kết quả:</strong> NST nhân đôi <strong>1 lần</strong> (trước Giảm phân I) nhưng tế bào phân chia liên tiếp <strong>2 lần</strong> (Giảm phân I: NST kép xếp 2 hàng rồi phân li độc lập; Giảm phân II: tách chromatid). Từ 1 tế bào mẹ ($2n$) tạo ra <strong>4 tế bào con đơn bội ($n$)</strong> khác nhau về tổ hợp NST.',
          '<strong>Ở động vật:</strong> 1 tế bào sinh tinh ($2n$) $\\to$ <strong>4 tinh trùng ($n$)</strong>; 1 tế bào sinh trứng ($2n$) $\\to$ <strong>1 trứng ($n$)</strong> và 3 thể cực tiêu biến.'
        ]],
        ['3. Hình họa Đối chiếu Nguyên phân vs Giảm phân', [
          S('So sánh số lần phân chia và bộ NST của tế bào con trong Nguyên phân ($2n \\to 2n$) và Giảm phân ($2n \\to n$):', 'bio_mitosis_meiosis', 'Đối chiếu kết quả Nguyên phân (2 TB 2n) và Giảm phân (4 giao tử n)')
        ]],
        ['4. Mối liên hệ Nguyên phân – Giảm phân – Thụ tinh', [
          '<strong>Ổn định bộ NST loài:</strong> Giảm phân giảm số lượng NST còn một nửa ($2n \\to n$); <strong>thụ tinh</strong> kết hợp giao tử đực ($n$) và cái ($n$) khôi phục bộ NST lưỡng bội ($2n$); nguyên phân giúp hợp tử phát triển thành cơ thể trưởng thành.',
          '<strong>Tạo biến dị tổ hợp:</strong> Sự phân li độc lập của các cặp NST trong giảm phân kết hợp với sự tổ hợp ngẫu nhiên của giao tử khi thụ tinh tạo vô số kiểu hình đa dạng.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy số lần nhân đôi NST trong Giảm phân:</strong> Dù có 2 lần phân bào (GP I và GP II), NST chỉ nhân đôi đúng <strong>1 lần duy nhất</strong> ở kì trung gian trước GP I!',
          '⚠️ <strong>Bẫy số lượng tinh trùng vs trứng:</strong> Từ $a$ tế bào sinh tinh tạo $4a$ tinh trùng, nhưng từ $a$ tế bào sinh trứng chỉ tạo <strong>$a$ tế bào trứng</strong> có khả năng thụ tinh.'
        ]]
      ]
    },

    b44: {
      goal: 'Phân biệt NST thường với NST giới tính, trình bày cơ chế xác định giới tính tỉ lệ 1:1 ở người và phân tích các yếu tố môi trường, hormone ảnh hưởng đến giới tính.',
      labId: 'punnett', lab: 'punnett',
      branches: [
        ['1. Nhiễm sắc thể giới tính', [
          '<strong>Khái niệm:</strong> Là loại NST mang gene quy định giới tính (và một số tính trạng liên quan hoặc không liên quan đến giới tính).',
          '<strong>Các kiểu cặp NST giới tính ở sinh vật:</strong><br/>• <em>Đực XY – Cái XX:</em> Người, động vật có vú, ruồi giấm.<br/>• <em>Đực XX – Cái XY (hoặc ZW):</em> Chim, ếch nhái, bò sát, bướm.<br/>• <em>Đực XO – Cái XX:</em> Châu chấu, bọ xít.'
        ]],
        ['2. Cơ chế xác định giới tính ở người (Tỉ lệ 1 : 1)', [
          '<strong>Bộ NST ở người ($2n = 46$):</strong> Nam giới là $44A + XY$; Nữ giới là $44A + XX$.',
          '<strong>Sơ đồ lai xác định giới tính:</strong><br/>$P$: Bố ($44A + XY$) $\\times$ Mẹ ($44A + XX$)<br/>$G$: $(22A + X),\\; (22A + Y)$ $\\times$ $(22A + X)$<br/>$F_1$: $1\\;(44A + XX)$ (Con gái) : $1\\;(44A + XY)$ (Con trai).',
          '<strong>Kết luận:</strong> Người bố tạo 2 loại tinh trùng $X$ và $Y$ với tỉ lệ ngang nhau ($50\\% : 50\\%$), nên <strong>tinh trùng của bố quyết định giới tính con</strong> (tỉ lệ nam : nữ xấp xỉ $1 : 1$ trên quy mô lớn).'
        ]],
        ['3. Hình họa Cơ chế Xác định giới tính', [
          S('Minh họa sự phân li cặp NST giới tính $XY \\times XX$ cho tỉ lệ $1\\text{ gái} : 1\\text{ trai}$:', 'bio_sex_linkage', 'Cơ chế xác định giới tính 1:1 ở người và so sánh với di truyền liên kết')
        ]],
        ['4. Yếu tố ảnh hưởng đến sự phân hóa giới tính', [
          '<strong>Hormone sinh dục:</strong> Sử dụng hormone <em>methyltestosterone</em> sớm ở cá rô phi bột có thể chuyển cá cái thành cá đực (lớn nhanh, năng suất cao hơn).',
          '<strong>Nhiệt độ môi trường ấp trứng:</strong> Ở một số loài bò sát như rùa biển xanh, trứng ấp ở nhiệt độ <strong>$> 30,3^\\circ\\text{C}$</strong> nở toàn con cái, <strong>$< 27,7^\\circ\\text{C}$</strong> nở toàn con đực; nhiệt độ trung gian nở cả hai giới.'
        ]],
        ['5. Bẫy đề & Ý nghĩa xã hội', [
          '⚠️ <strong>Ý nghĩa nhân văn:</strong> Hiểu rõ tỉ lệ trai : gái $1 : 1$ là quy luật tự nhiên giúp bác bỏ quan niệm trọng nam khinh nữ; pháp luật <strong>nghiêm cấm lựa chọn giới tính thai nhi</strong> để tránh mất cân bằng giới tính.',
          '⚠️ <strong>Thử nhanh trên Mini-Lab Lưới Punnett:</strong> Chọn chế độ <em>Giới tính (XX/XY)</em> để quan sát bảng tổ hợp giao tử.'
        ]]
      ]
    },

    b45: {
      goal: 'Trình bày thí nghiệm phát hiện Di truyền liên kết của Thomas Morgan (1910) trên ruồi giấm, giải thích cơ sở tế bào học và phân biệt với Quy luật phân li độc lập của Mendel.',
      branches: [
        ['1. Khái niệm Di truyền liên kết', [
          '<strong>Định nghĩa:</strong> Là hiện tượng một nhóm tính trạng được <strong>di truyền cùng nhau</strong>, do các gene quy định chúng cùng nằm trên <strong>một nhiễm sắc thể</strong> và cùng phân li về giao tử trong giảm phân.'
        ]],
        ['2. Thí nghiệm của Morgan trên Ruồi giấm (1910)', [
          '<strong>Đối tượng:</strong> Ruồi giấm (dễ nuôi, đẻ nhiều, vòng đời ngắn 10–14 ngày, $2n = 8$ dễ quan sát, nhiều biến dị).',
          '<strong>Diễn biến phép lai:</strong><br/>• $P_{tc}$: Thân xám, cánh dài ($\\frac{BV}{BV}$) $\\times$ Thân đen, cánh cụt ($\\frac{bv}{bv}$) $\\to F_1$: $100\\%$ Xám, dài ($\\frac{BV}{bv}$).<br/>• <strong>Lai phân tích ruồi đực $F_1$:</strong> $\\text{♂ } \\frac{BV}{bv}$ (Xám, dài) $\\times$ $\\text{♀ } \\frac{bv}{bv}$ (Đen, cụt).',
          '<strong>Kết quả $F_a$:</strong> Thu tỉ lệ <strong>$1$ Xám, dài : $1$ Đen, cụt</strong> (chỉ có 2 kiểu hình giống $P$, <strong>KHÔNG</strong> ra $1:1:1:1$).',
          '<strong>Giải thích:</strong> Hai gene $B$ và $V$ cùng nằm trên 1 NST nên ruồi đực $F_1$ chỉ tạo <strong>2 loại giao tử</strong> ($\\underline{BV}$ và $\\underline{bv}$).'
        ]],
        ['3. Hình họa NST mang gene liên kết (Morgan)', [
          S('Hai cặp gene $B/b$ và $V/v$ cùng nằm trên 1 cặp NST tương đồng nên luôn đi cùng nhau khi giảm phân:', 'bio_sex_linkage', 'Thí nghiệm Morgan: Lai phân tích thu tỉ lệ 1:1 (chỉ 2 kiểu hình)')
        ]],
        ['4. Đối chiếu Phân li độc lập vs Di truyền liên kết', [
          '<strong>Vị trí gene:</strong> Phân li độc lập (nằm trên các cặp NST khác nhau) $\\leftrightarrow$ Liên kết (cùng nằm trên 1 cặp NST).',
          '<strong>Số loại giao tử cơ thể dị hợp 2 cặp:</strong> Phân li độc lập tạo 4 loại ($AB, Ab, aB, ab$) $\\leftrightarrow$ Liên kết hoàn toàn chỉ tạo <strong>2 loại</strong> ($\\underline{BV}, \\underline{bv}$).',
          '<strong>Tỉ lệ lai phân tích:</strong> Phân li độc lập $1:1:1:1$ $\\leftrightarrow$ Liên kết hoàn toàn <strong>$1:1$</strong>.',
          '<strong>Ý nghĩa chọn giống:</strong> Di truyền liên kết <strong>hạn chế biến dị tổ hợp</strong>, đảm bảo sự di truyền bền vững của từng nhóm tính trạng quý luôn đi kèm nhau.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy nhận diện quy luật từ tỉ lệ $F_2$:</strong> Khi lai $F_1$ dị hợp 2 cặp tự thụ/giao phối: nếu ra $9:3:3:1$ là <strong>Phân li độc lập</strong>; nếu ra <strong>$3:1$</strong> (hoặc lai phân tích ra <strong>$1:1$</strong>) là <strong>Di truyền liên kết</strong>!'
        ]]
      ]
    },

    b46: {
      goal: 'Phân biệt Đột biến cấu trúc NST (4 dạng) và Đột biến số lượng NST (lệch bội, đa bội); nêu được ví dụ bệnh ở người và ứng dụng trong chọn giống cây trồng.',
      branches: [
        ['1. Đột biến Cấu trúc NST (4 dạng)', [
          '<strong>Khái niệm:</strong> Là những biến đổi trong cấu trúc của một hay nhiều NST do đứt gãy và nối lại bất thường.',
          '<strong>4 Dạng cơ bản (trên NST gốc $A\\,B\\,C\\,D\\,E$):</strong><br/>1. <strong>Mất đoạn:</strong> Mất 1 đoạn NST (giảm số gene; VD: hội chứng tiếng mèo kêu do mất đoạn NST số 5).<br/>2. <strong>Lặp đoạn:</strong> Một đoạn lặp lại nhiều lần (tăng cường/giảm biểu hiện tính trạng; VD: lặp đoạn ở đại mạch tăng hoạt tính enzyme amylase sản xuất bia).<br/>3. <strong>Đảo đoạn:</strong> Một đoạn đứt ra quay $180^\\circ$ nối lại (không đổi số lượng gene, đổi trật tự).<br/>4. <strong>Chuyển đoạn:</strong> Trao đổi đoạn giữa 2 NST không tương đồng (VD: chuyển đoạn NST 9–22 gây bệnh ung thư bạch cầu tủy mạn tính).'
        ]],
        ['2. Đột biến Số lượng NST (Lệch bội & Đa bội)', [
          '<strong>1. Đột biến lệch bội (dị bội):</strong> Thay đổi số lượng NST ở <strong>một hoặc một vài cặp</strong> tương đồng ($2n+1, 2n-1, 2n+2...$). Cơ chế: 1 cặp NST không phân li trong giảm phân tạo giao tử $(n+1)$ hoặc $(n-1)$.<br/>• <em>Ví dụ ở người:</em> <strong>Hội chứng Down</strong> (3 NST số 21, $2n+1 = 47$), <strong>Turner</strong> ($XO$, $2n-1 = 45$), <strong>Klinefelter</strong> ($XXY$, $2n+1 = 47$).',
          '<strong>2. Đột biến đa bội:</strong> Tăng số lượng NST lên <strong>một số nguyên lần bộ đơn bội $n$</strong> (lớn hơn $2n$: $3n, 4n, 5n...$) ở <strong>tất cả các cặp NST</strong>.<br/>• <em>Đặc điểm:</em> Tế bào to, cơ quan sinh dưỡng lớn, sinh trưởng mạnh, chống chịu tốt; đa bội lẻ ($3n$) thường <strong>không hạt</strong>.'
        ]],
        ['3. Hình họa 4 Dạng Cấu trúc & Số lượng NST', [
          S('Sơ đồ trực quan phân biệt 4 dạng đột biến cấu trúc (Mất, Lặp, Đảo, Chuyển đoạn) và 2 dạng số lượng (Lệch bội, Đa bội):', 'bio_chrom_mutation', 'Phân biệt Đột biến cấu trúc và Đột biến số lượng NST')
        ]],
        ['4. Ứng dụng & Tác hại thực tiễn', [
          '<strong>Ứng dụng đa bội ở thực vật:</strong> Tạo <strong>dưa hấu tam bội ($3n$) không hạt</strong>, chuối nhà ($3n$) không hạt, nho không hạt, dâu tằm tứ bội ($4n$) lá to nuôi tằm năng suất cao.',
          '<strong>Tác hại:</strong> Đa số đột biến cấu trúc và lệch bội gây mất cân bằng hệ gene, làm giảm sức sống, giảm khả năng sinh sản hoặc gây hội chứng/bệnh di truyền nguy hiểm ở người.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy Lệch bội vs Đa bội:</strong> <strong>Lệch bội</strong> chỉ tăng/giảm ở <em>1 hoặc vài cặp</em> (VD: $2n+1$); <strong>Đa bội</strong> tăng đều ở <em>tất cả các cặp</em> ($3n, 4n$). Thể đa bội rất phổ biến ở thực vật nhưng hiếm gặp ở động vật bậc cao.'
        ]]
      ]
    },

    // ==================== CHƯƠNG XIII: DI TRUYỀN HỌC VỚI CON NGƯỜI ====================
    b47: {
      goal: 'Phân biệt bệnh và tật di truyền ở người, nêu biện pháp hạn chế phát sinh và giải thích cơ sở di truyền của Luật Hôn nhân và Gia đình (tuổi kết hôn, cấm cận huyết 3 đời).',
      branches: [
        ['1. Bệnh & Tật di truyền ở người', [
          '<strong>Bệnh di truyền:</strong> Rối loạn chức năng sinh lí/chuyển hóa của cơ thể do đột biến gene hoặc đột biến NST:<br/>• <em>Do đột biến NST:</em> Hội chứng <strong>Down</strong> (3 NST 21 — mắt xếch, cổ ngắn, si đần), <strong>Turner</strong> ($XO$ — nữ thấp, không có kinh nguyệt, vô sinh).<br/>• <em>Do đột biến gene:</em> <strong>Bệnh bạch tạng</strong> (da/tóc trắng, mắt hồng — lặn NST thường), <strong>câm điếc bẩm sinh</strong>, bệnh mù màu, máu khó đông.',
          '<strong>Tật di truyền:</strong> Những bất thường về hình thái cơ quan xuất hiện ngay khi sinh: <strong>tật hở khe môi – hàm (sứt môi)</strong>, <strong>dính ngón tay/chân</strong>, <strong>thừa ngón</strong>, bàn chân mất ngón.'
        ]],
        ['2. Di truyền học với Hôn nhân & Gia đình', [
          '<strong>Độ tuổi kết hôn hợp pháp (Luật HN&GĐ Việt Nam):</strong> <strong>Nam từ đủ 20 tuổi trở lên, Nữ từ đủ 18 tuổi trở lên</strong> (đảm bảo phát triển thể chất, tâm lí và sinh con khỏe mạnh).',
          '<strong>Cấm kết hôn cận huyết trong phạm vi 3 đời:</strong> Vì những người có quan hệ huyết thống gần có xác suất cao cùng mang các <strong>allele đột biến lặn có hại</strong> giống nhau $\\to$ kết hôn gần làm tăng vọt tỉ lệ sinh con đồng hợp lặn ($aa$) mắc bệnh di truyền, dị tật bẩm sinh (lên tới 20–30%).',
          '<strong>Nghiêm cấm lựa chọn giới tính thai nhi</strong> dưới mọi hình thức; bảo vệ chế độ hôn nhân một vợ một chồng.'
        ]],
        ['3. Hình họa Cơ sở NST của các Hội chứng Di truyền', [
          S('Các bất thường NST (Down 3 NST 21, Turner XO, mất đoạn NST 5) là nguyên nhân hàng đầu gây hội chứng bẩm sinh:', 'bio_chrom_mutation', 'Minh họa đột biến lệch bội (Down, Turner) và cấu trúc NST ở người')
        ]],
        ['4. Biện pháp hạn chế Bệnh/Tật di truyền', [
          '<strong>Tư vấn di truyền & Sàng lọc trước sinh:</strong> Khám sức khỏe tiền hôn nhân, lập phả hệ gia đình, siêu âm và xét nghiệm sàng lọc (NIPT, chọc ối) phát hiện sớm thai nhi bất thường NST.',
          '<strong>Bảo vệ môi trường sống:</strong> Đấu tranh chống vũ khí hạt nhân/hóa học, hạn chế lạm dụng thuốc trừ sâu, hóa chất độc hại, không tiếp xúc nguồn phóng xạ; phụ nữ mang thai tránh sinh con ở độ tuổi quá muộn ($> 35$ tuổi làm tăng nguy cơ sinh con mắc Down).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy giải thích kết hôn cận huyết:</strong> Kết hôn gần <strong>KHÔNG</strong> làm phát sinh đột biến mới; bản chất là làm <strong>tăng xác suất các allele lặn có hại sẵn có</strong> gặp nhau ở trạng thái đồng hợp lặn ($aa$) để biểu hiện thành bệnh!'
        ]]
      ]
    },

    b48: {
      goal: 'Nêu được các ứng dụng tiêu biểu của công nghệ di truyền trong nông nghiệp, y học, pháp y, môi trường và trình bày ý nghĩa của vấn đề đạo đức sinh học.',
      branches: [
        ['1. Ứng dụng trong Nông nghiệp', [
          '<strong>Cây trồng biến đổi gene (GMO):</strong> <strong>Ngô Bt</strong> kháng sâu đục thân (giảm thuốc trừ sâu), <strong>Lúa vàng (Golden Rice)</strong> giàu $\\beta$-carotene (tiền vitamin A chống khô mắt/mù lòa ở trẻ em), đậu tương kháng thuốc diệt cỏ, cây chịu hạn/mặn.',
          '<strong>Chăn nuôi:</strong> Tạo giống vật nuôi tăng trưởng nhanh, giàu dinh dưỡng (cá hồi biến đổi gene, cừu/bò tiết protein dược phẩm trong sữa).'
        ]],
        ['2. Ứng dụng trong Y học & Dược phẩm', [
          '<strong>Sản xuất dược phẩm sinh học:</strong> Chuyển gene người vào vi khuẩn <em>E. coli</em> sản xuất lượng lớn <strong>hormone Insulin</strong> chữa tiểu đường, hormone sinh trưởng người, kháng thể đơn dòng.',
          '<strong>Vaccine & Điều trị hiện đại:</strong> <strong>Vaccine mRNA</strong> phòng bệnh truyền nhiễm; <strong>Liệu pháp gene</strong> (thay thế hoặc sửa chữa gene bệnh); công nghệ chỉnh sửa gene chính xác <strong>CRISPR/Cas9</strong>.'
        ]],
        ['3. Ứng dụng trong Pháp y & Môi trường', [
          '<strong>Pháp y & Huyết thống:</strong> Phân tích dấu vân tay DNA (kết hợp kĩ thuật nhân bản PCR) để xác định quan hệ cha–con, nhận dạng hài cốt liệt sĩ, truy tìm thủ phạm từ mẫu tóc/máu/tế bào siêu nhỏ.',
          '<strong>Xử lí ô nhiễm môi trường:</strong> Tạo chủng <strong>vi khuẩn biến đổi gene phân hủy dầu tràn</strong> trên biển, vi sinh vật hấp thụ kim loại nặng và phân giải chất thải độc hại.'
        ]],
        ['4. Hình họa Cơ sở Phân tử của Công nghệ Di truyền', [
          S('Kĩ thuật PCR nhân bản DNA và công nghệ tái tổ hợp dựa trên nguyên tắc bổ sung phổ biến ở mọi loài sinh vật:', 'bio_dna_rep_trans', 'Tái bản DNA (PCR) và phiên mã — nền tảng kĩ thuật công nghệ di truyền')
        ]],
        ['5. Đạo đức Sinh học & Lưu ý ôn tập', [
          '<strong>Đạo đức sinh học:</strong> Là hệ thống quy chuẩn đạo đức đánh giá <strong>lợi ích và rủi ro</strong> (an toàn thực phẩm GMO, nguy cơ mất đa dạng sinh học, cấm nhân bản vô tính người, bảo mật dữ liệu gene cá nhân) nhằm kiểm soát ứng dụng công nghệ vì mục đích nhân đạo, an toàn.'
        ]]
      ]
    },

    // ==================== CHƯƠNG XIV: TIẾN HOÁ ====================
    b49: {
      goal: 'Phát biểu khái niệm tiến hóa sinh học, so sánh Chọn lọc nhân tạo với Chọn lọc tự nhiên và lấy được ví dụ sinh động cho mỗi hình thức chọn lọc.',
      branches: [
        ['1. Khái niệm Tiến hóa sinh học', [
          '<strong>Định nghĩa:</strong> Tiến hóa là quá trình <strong>biến đổi đặc điểm di truyền của quần thể sinh vật</strong> qua nhiều thế hệ, dẫn đến hình thành các đặc điểm thích nghi và các loài sinh vật mới từ tổ tiên chung.'
        ]],
        ['2. Chọn lọc Nhân tạo (CLNT)', [
          '<strong>Động lực:</strong> Do <strong>con người</strong> tiến hành dựa trên nhu cầu kinh tế và thị hiếu (chọn giữ cá thể có biến dị có lợi cho con người để nhân giống, loại bỏ cá thể không mong muốn).',
          '<strong>Kết quả:</strong> Tạo ra hàng loạt giống vật nuôi, cây trồng phong phú thích nghi với nhu cầu con người.',
          '<strong>Ví dụ kinh điển:</strong> Từ 1 loài <strong>cây mù tạc hoang dại</strong> (<em>Brassica oleracea</em>) chọn lọc tạo ra bắp cải, súp lơ trắng, bông cải xanh, su hào, cải xoăn; giống gà siêu thịt/siêu trứng; các giống chó cảnh đa dạng.'
        ]],
        ['3. Chọn lọc Tự nhiên (CLTN)', [
          '<strong>Động lực:</strong> Do <strong>điều kiện tự nhiên</strong> (đấu tranh sinh tồn với môi trường, vật ăn thịt, dịch bệnh). Cá thể mang biến dị <strong>thích nghi hơn</strong> sẽ sống sót nhiều hơn và sinh sản để lại nhiều con cháu hơn.',
          '<strong>Kết quả:</strong> Hình thành quần thể sinh vật thích nghi với môi trường sống và dần hình thành loài mới.',
          '<strong>Ví dụ kinh điển:</strong> Sự <strong>hóa đen của quần thể bướm sâu đo bạch dương</strong> (<em>Biston betularia</em>) ở vùng công nghiệp khói bụi nước Anh; sự xuất hiện các chủng <strong>vi khuẩn kháng thuốc kháng sinh</strong>.'
        ]],
        ['4. Hình họa Tiến trình Tiến hóa Sinh giới', [
          S('Chọn lọc tự nhiên là nhân tố định hướng xuyên suốt lịch sử tiến hóa của sinh giới:', 'bio_evolution_human', 'Chọn lọc tự nhiên định hướng quá trình tiến hóa và thích nghi')
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy vi khuẩn kháng kháng sinh:</strong> Kháng sinh <strong>KHÔNG</strong> trực tiếp tạo ra đột biến kháng thuốc; đột biến kháng thuốc đã phát sinh ngẫu nhiên từ trước, kháng sinh chỉ đóng vai trò <strong>tác nhân chọn lọc</strong> tiêu diệt vi khuẩn nhạy cảm và giữ lại chủng kháng thuốc!'
        ]]
      ]
    },

    b50: {
      goal: 'So sánh quan điểm tiến hóa của Lamarck và Darwin; trình bày nội dung Thuyết tiến hóa tổng hợp hiện đại (tiến hóa nhỏ, tiến hóa lớn) và vai trò của 5 nhân tố tiến hóa.',
      branches: [
        ['1. Quan điểm Lamarck vs Darwin (VD Hươu cao cổ)', [
          '<strong>Quan điểm Lamarck (1809):</strong> Cho rằng sinh vật <em>chủ động biến đổi</em> theo sự thay đổi ngoại cảnh (hươu rướn cổ ăn lá cao nên cổ dài ra) và truyền đặc điểm tập nhiễm đó cho đời sau → <strong>Sai về cơ chế di truyền biến dị</strong>.',
          '<strong>Học thuyết Darwin (1859):</strong> Trong quần thể vốn có sẵn các <strong>biến dị cá thể vô hướng</strong> (con cổ ngắn, con cổ dài); khi thức ăn dưới thấp cạn dần, <strong>Chọn lọc tự nhiên</strong> giữ lại những con cổ dài (dễ ăn lá cao, sống sót và sinh sản nhiều hơn), đào thải con cổ ngắn $\\to$ hình thành loài hươu cao cổ.'
        ]],
        ['2. Thuyết Tiến hóa Tổng hợp hiện đại', [
          'Kết hợp học thuyết Chọn lọc tự nhiên của Darwin với thành tựu Di truyền học hiện đại (Mendel, di truyền học quần thể, sinh học phân tử).',
          '<strong>Tiến hóa nhỏ:</strong> Quá trình biến đổi tần số allele và thành phần kiểu gene của <strong>quần thể</strong> (đơn vị tiến hóa cơ bản), kết quả hình thành <strong>loài mới</strong>.',
          '<strong>Tiến hóa lớn:</strong> Quá trình hình thành các đơn vị phân loại trên loài (chi, họ, bộ, lớp, ngành, giới) trong lịch sử địa chất lâu dài.'
        ]],
        ['3. 5 Nhân tố Tiến hóa (Trọng tâm thi)', [
          '<strong>1. Đột biến:</strong> Tạo allele mới — nguồn <strong>nguyên liệu sơ cấp</strong>, thay đổi tần số allele rất chậm, vô hướng.',
          '<strong>2. Di – nhập gene:</strong> Trao đổi cá thể/giao tử giữa các quần thể $\\to$ làm giàu hoặc thay đổi vốn gene nhanh chóng.',
          '<strong>3. Chọn lọc tự nhiên (CLTN):</strong> Tác động trực tiếp lên <strong>kiểu hình</strong>, gián tiếp làm đổi tần số allele <strong>theo một hướng xác định</strong> (nhân tố duy nhất quy định chiều hướng tiến hóa).',
          '<strong>4. Yếu tố ngẫu nhiên (phiêu bạt di truyền):</strong> Bão lũ, cháy rừng, dịch bệnh làm đổi đột ngột tần số allele vô hướng, mạnh ở quần thể kích thước nhỏ (có thể loại bỏ cả allele có lợi).',
          '<strong>5. Giao phối không ngẫu nhiên:</strong> Tự thụ phấn, giao phối cận huyết $\\to$ <strong>KHÔNG làm đổi tần số allele</strong>, chỉ đổi thành phần kiểu gene (tăng đồng hợp, giảm dị hợp).'
        ]],
        ['4. Hình họa Hệ thống 5 Nhân tố Tiến hóa', [
          S('Tổng kết 5 nhân tố tiến hóa cốt lõi trong Thuyết tiến hóa tổng hợp hiện đại:', 'bio_evolution_human', '5 nhân tố tiến hóa hiện đại (duy nhất CLTN có tính định hướng)')
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy 1 (Tác động của CLTN):</strong> CLTN tác động trực tiếp lên <strong>kiểu hình</strong> (KHÔNG tác động trực tiếp lên kiểu gene!).',
          '⚠️ <strong>Bẫy 2 (Giao phối không ngẫu nhiên):</strong> Là nhân tố duy nhất trong 5 nhân tố <strong>không làm thay đổi tần số allele</strong> của quần thể, chỉ làm nghèo vốn gene do giảm dị hợp.'
        ]]
      ]
    },

    b51: {
      goal: 'Trình bày 3 giai đoạn phát sinh và phát triển sự sống trên Trái Đất (từ hóa học đến sinh học) và nêu đúng trình tự các dạng tổ tiên trong quá trình phát sinh loài người.',
      branches: [
        ['1. Giai đoạn 1: Tiến hóa Hóa học', [
          '<strong>Bối cảnh Trái Đất sơ khai (~4,5 tỉ năm trước):</strong> Khí quyển nguyên thủy chưa có oxygen tự do ($\\ce{O2}$), giàu $\\ce{CH4, NH3, H2, H2O}$, nhiều nguồn năng lượng (sấm sét, tia UV, núi lửa).',
          '<strong>Diễn biến:</strong> Chất vô cơ $\\to$ Hợp chất hữu cơ đơn giản (amino acid, nucleotide, đường đơn) $\\to$ Đại phân tử hữu cơ (protein, nucleic acid).',
          '<strong>Chứng minh thực nghiệm:</strong> <strong>Thí nghiệm Miller – Urey (1953)</strong> phóng tia lửa điện qua hỗn hợp khí $\\ce{CH4, NH3, H2, H2O}$ thu được các amino acid hữu cơ.'
        ]],
        ['2. Giai đoạn 2: Tiến hóa Tiền sinh học', [
          'Các đại phân tử hữu cơ (protein, nucleic acid, lipid) tập trung trong đại dương nguyên thủy, được bao bọc bởi lớp màng lipid tạo thành các giọt <strong>tế bào sơ khai (protobiont)</strong>.',
          'Chọn lọc tự nhiên tác động giữ lại những tế bào sơ khai có khả năng trao đổi chất, sinh trưởng và tự nhân đôi → hình thành những <strong>tế bào sống đầu tiên</strong> (~3,5–3,8 tỉ năm trước).'
        ]],
        ['3. Giai đoạn 3: Tiến hóa Sinh học', [
          'Sự sống phát triển liên tục từ đơn giản đến phức tạp dưới tác động của các nhân tố tiến hóa:',
          '<strong>Trình tự phát triển:</strong> Sinh vật <strong>nhân sơ đơn bào</strong> (vi khuẩn) $\\to$ Sinh vật <strong>nhân thực đơn bào</strong> $\\to$ Sinh vật <strong>đa bào</strong> $\\to$ Sinh vật di cư từ <strong>dưới nước lên cạn</strong> và phân hóa thành 5 giới sinh vật đa dạng ngày nay.'
        ]],
        ['4. Phát sinh Loài người & Hình họa Tổng hợp', [
          '<strong>Nguồn gốc:</strong> Người và vượn người ngày nay (tinh tinh, gorila, đười ươi) có <strong>chung một nguồn gốc</strong> từ vượn người hóa thạch cổ đại (chứ người không tiến hóa trực tiếp từ tinh tinh hiện đại).',
          '<strong>Trình tự tiến hóa các loài thuộc chi Người:</strong><br/><em>Australopithecus</em> (Vượn người phương Nam — đi bằng 2 chân) $\\to$ <em>Homo habilis</em> (Người khéo léo — biết chế tạo công cụ đá) $\\to$ <em>Homo erectus</em> (Người đứng thẳng — biết dùng lửa) $\\to$ <em>Homo neanderthalensis</em> $\\to$ <strong><em>Homo sapiens</em> (Người hiện đại)</strong>.',
          S('Chuỗi 3 giai đoạn phát sinh sự sống và cây tiến hóa hình thành loài người hiện đại Homo sapiens:', 'bio_evolution_human', '3 giai đoạn phát sinh sự sống và trình tự phát sinh loài người')
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy khí quyển sơ khai:</strong> Trong thí nghiệm Miller – Urey và bầu khí quyển Trái Đất sơ khai <strong>KHÔNG có khí $\\ce{O2}$ tự do</strong> (oxygen tự do chỉ xuất hiện dồi dào về sau nhờ vi khuẩn lam và thực vật quang hợp).',
          '⚠️ <strong>Bẫy nguồn gốc loài người:</strong> Con người <strong>không</strong> tiến hóa từ tinh tinh/khỉ ngày nay, mà tiến hóa từ <strong>tổ tiên chung</strong> đã tuyệt chủng.'
        ]]
      ]
    }
  };

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_BIO_2);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_BIO_2);
  }
})();
