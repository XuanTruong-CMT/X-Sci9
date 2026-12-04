/**
 * X-Sci 9 Pro — Nhóm 4, Chặng 4E: Nâng cấp Sơ đồ tư duy Sinh học 9 — Chương XI (Bài 36 → Bài 41)
 * Đường dẫn: data/mm-bio-1.js
 * Chuẩn hóa 5 nhánh/bài, nhúng trực tiếp hình họa SVG từ js/svg-bio.js & liên kết Toolkit / Mini-Lab.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_BIO_1 = {
    // ==================== CHƯƠNG XI: DI TRUYỀN MENDEL & CƠ SỞ PHÂN TỬ ====================
    b36: {
      goal: 'Phát biểu khái niệm di truyền, biến dị, gene là trung tâm di truyền học; trình bày phương pháp nghiên cứu của Mendel và sử dụng chính xác hệ thống thuật ngữ, kí hiệu.',
      labId: 'punnett', lab: 'punnett',
      branches: [
        ['1. Di truyền, Biến dị & Vai trò của Gene', [
          '<strong>Di truyền:</strong> Là hiện tượng truyền đạt các tính trạng của bố mẹ, tổ tiên cho các thế hệ con cháu.',
          '<strong>Biến dị:</strong> Là hiện tượng con sinh ra có những đặc điểm khác nhau và khác với bố mẹ.',
          '<strong>Gene — Trung tâm di truyền học:</strong> Gene (nhân tố di truyền) nằm trong tế bào, quy định mọi tính trạng; di truyền và biến dị là 2 hiện tượng song song, gắn liền với quá trình sinh sản.'
        ]],
        ['2. Ý tưởng & Phương pháp nghiên cứu của Mendel', [
          '<strong>Đối tượng thí nghiệm (Đậu Hà Lan):</strong> Tự thụ phấn nghiêm ngặt, dễ lai nhân tạo, thời gian sinh trưởng ngắn, nhiều cặp tính trạng tương phản rõ rệt (hoa tím/trắng, hạt vàng/xanh, vỏ trơn/nhăn...).',
          '<strong>4 bước phương pháp phân tích các thế hệ lai:</strong> (1) Tạo dòng thuần chủng → (2) Lai các cặp bố mẹ khác nhau về 1 hoặc vài cặp tính trạng tương phản → (3) Dùng <strong>toán xác suất thống kê</strong> phân tích kết quả $F_1, F_2, F_3$ → (4) Đề xuất giả thuyết (quy luật) và kiểm chứng bằng thực nghiệm.'
        ]],
        ['3. Hệ thống Thuật ngữ & Kí hiệu chuẩn SGK', [
          '<strong>Thuật ngữ cốt lõi:</strong> <em>Tính trạng</em> (đặc điểm hình thái/sinh lí), <em>Cặp tính trạng tương phản</em> (2 trạng thái trái ngược nhau), <em>Allele</em> (các trạng thái khác nhau của cùng 1 gene, VD: $A, a$).',
          '<strong>Kiểu gene vs Kiểu hình:</strong> <em>Kiểu gene</em> là tổ hợp toàn bộ gene trong tế bào (đồng hợp trội $AA$, đồng hợp lặn $aa$, dị hợp $Aa$); <em>Kiểu hình</em> là tổ hợp tính trạng biểu hiện ra bên ngoài.',
          '<strong>Kí hiệu sơ đồ lai:</strong> $P$ (bố mẹ xuất phát), $\\times$ (phép lai), $G$ (giao tử), $F_1, F_2$ (thế hệ con thứ 1, thứ 2), $P_{tc}$ (bố mẹ thuần chủng).'
        ]],
        ['4. Hình họa Sơ đồ lai cơ bản & Lưới Punnett', [
          S('Minh họa cách viết sơ đồ lai từ $P_{tc} \\to F_1 \\to F_2$ và cách lập bảng tổ hợp giao tử Punnett:', 'bio_mendel_mono', 'Kí hiệu sơ đồ lai chuẩn và bảng lưới Punnett 2×2')
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy thuần chủng (Đồng hợp):</strong> Cơ thể thuần chủng (dòng thuần) có kiểu gene <strong>đồng hợp</strong> ($AA$ hoặc $aa$), khi tự thụ phấn qua nhiều thế hệ <strong>không phân tính</strong> (con luôn đồng nhất kiểu hình với bố mẹ).',
          '⚠️ <strong>Mở Mini-Lab Lưới Punnett:</strong> Nhập nhanh các phép lai $AA \\times aa$, $Aa \\times Aa$, $Aa \\times aa$ để kiểm tra ngay tỉ lệ kiểu gene và kiểu hình.'
        ]]
      ]
    },

    b37: {
      goal: 'Phát biểu Quy luật phân li và Quy luật phân li độc lập của Mendel, thực hiện phép lai phân tích và giải thành thạo bài toán lai 1–2 cặp tính trạng.',
      labId: 'punnett', lab: 'punnett',
      branches: [
        ['1. Quy luật Phân li (Lai 1 cặp tính trạng)', [
          '<strong>Thí nghiệm:</strong> $P_{tc}$ Hoa tím ($AA$) $\\times$ Hoa trắng ($aa$) $\\to F_1$: $100\\%$ Hoa tím ($Aa$) $\\to F_1 \\times F_1 \\to F_2$: <strong>$3$ Hoa tím : $1$ Hoa trắng</strong> (Kiểu gene: $1AA : 2Aa : 1aa$).',
          '<strong>Nội dung quy luật:</strong> Mỗi tính trạng do một cặp nhân tố di truyền (cặp allele) quy định; trong quá trình phát sinh giao tử, <strong>mỗi nhân tố trong cặp phân li đồng đều</strong> về mỗi giao tử (50% $A$ : 50% $a$).',
          '<strong>Phép lai phân tích ($A\\_ \\times aa$):</strong> Lai cá thể mang tính trạng trội với cá thể <strong>đồng hợp lặn</strong> để kiểm tra kiểu gene:<br/>• Đời con đồng tính ($100\\%$ trội) $\\Rightarrow$ thuần chủng ($AA$).<br/>• Đời con phân tính ($1$ trội : $1$ lặn) $\\Rightarrow$ không thuần chủng ($Aa$).'
        ]],
        ['2. Quy luật Phân li độc lập (Lai 2 cặp tính trạng)', [
          '<strong>Thí nghiệm:</strong> $P_{tc}$ Vàng, trơn ($AABB$) $\\times$ Xanh, nhăn ($aabb$) $\\to F_1$: $100\\%$ Vàng, trơn ($AaBb$) $\\to F_2$ có 16 tổ hợp giao tử với tỉ lệ kiểu hình: $$9\\text{ Vàng, trơn} : 3\\text{ Vàng, nhăn} : 3\\text{ Xanh, trơn} : 1\\text{ Xanh, nhăn}$$',
          '<strong>Nội dung quy luật:</strong> Các cặp nhân tố di truyền (cặp allele) quy định các cặp tính trạng khác nhau <strong>phân li độc lập</strong> trong quá trình hình thành giao tử (điều kiện: mỗi cặp gene nằm trên một cặp NST tương đồng khác nhau).',
          '<strong>Ý nghĩa:</strong> Giải thích nguyên nhân xuất hiện phong phú <strong>biến dị tổ hợp</strong> (kiểu hình mới khác bố mẹ: vàng–nhăn, xanh–trơn) — nguồn nguyên liệu quan trọng cho chọn giống và tiến hóa.'
        ]],
        ['3. Hình họa 2 Quy luật di truyền Mendel', [
          S('Sơ đồ quy luật phân li 1 cặp tính trạng ($F_2$ tỉ lệ $3:1$) và quy tắc lai phân tích:', 'bio_mendel_mono', 'Quy luật Phân li Mendel: F2 có 1AA : 2Aa : 1aa (3 trội : 1 lặn)'),
          S('Bảng 16 tổ hợp lai 2 cặp tính trạng $AaBb \\times AaBb$ chứng minh $(3:1)\\times(3:1) = 9:3:3:1$:', 'bio_mendel_dihybrid', 'Quy luật Phân li độc lập: 9 kiểu gene, 4 kiểu hình tỉ lệ 9:3:3:1')
        ]],
        ['4. Công thức giải nhanh bài toán Lai 2 cặp', [
          '<strong>Quy tắc nhân xác suất (khi các cặp gene phân li độc lập):</strong> Tỉ lệ kiểu hình chung = <strong>tích</strong> tỉ lệ kiểu hình từng cặp tính trạng riêng rẽ.',
          '<strong>Mốc nhận diện nhanh kiểu lai $F_1$:</strong> $9:3:3:1 = (3:1)(3:1) \\Rightarrow AaBb \\times AaBb$; $3:3:1:1 = (3:1)(1:1) \\Rightarrow AaBb \\times Aabb\\text{ (hoặc }aaBb)$; $1:1:1:1 = (1:1)(1:1) \\Rightarrow AaBb \\times aabb$.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy số loại giao tử:</strong> Cơ thể có $n$ cặp gene dị hợp phân li độc lập tạo ra tối đa <strong>$2^n$ loại giao tử</strong> (VD: $AaBb$ tạo $2^2 = 4$ loại giao tử: $AB, Ab, aB, ab$; còn $AABb$ chỉ tạo $2^1 = 2$ loại: $AB, Ab$).',
          '⚠️ <strong>Lưu ý biến dị tổ hợp:</strong> Không tạo ra gene mới, chỉ là sự <strong>tổ hợp lại</strong> các allele vốn có của bố mẹ qua giảm phân và thụ tinh.'
        ]]
      ]
    },

    b38: {
      goal: 'Mô tả cấu trúc xoắn kép của DNA, viết chính xác công thức tính $N, L, H$ theo NTBS, nêu khái niệm gene và phân biệt cấu tạo – chức năng 3 loại RNA.',
      labId: 'dna', lab: 'dna',
      branches: [
        ['1. Cấu trúc hóa học & Không gian của DNA', [
          '<strong>Cấu tạo hóa học:</strong> Đại phân tử cấu tạo theo nguyên tắc đa phân, gồm 4 loại đơn phân nucleotide là <strong>A, T, G, C</strong> (chứa nguyên tố C, H, O, N, P).',
          '<strong>Mô hình xoắn kép (Watson – Crick, 1953):</strong> Gồm <strong>2 mạch polynucleotide</strong> xoắn song song đều quanh một trục tưởng tượng theo chiều từ trái sang phải (xoắn phải).',
          '<strong>Thông số kích thước chuẩn:</strong> Mỗi chu kì xoắn cao <strong>$34\\text{ \\AA}$</strong> gồm <strong>10 cặp nucleotide</strong> ($20$ nu), đường kính vòng xoắn <strong>$20\\text{ \\AA}$</strong>; mỗi nucleotide dài $3,4\\text{ \\AA}$ và có khối lượng trung bình $300\\text{ amu}$.',
          '<strong>Nguyên tắc bổ sung (NTBS):</strong> Giữa 2 mạch, <strong>A liên kết T bằng 2 liên kết hydrogen</strong>; <strong>G liên kết C bằng 3 liên kết hydrogen</strong>.'
        ]],
        ['2. Công thức bài tập DNA (Trọng tâm thi vào 10)', [
          '<strong>Tổng số nucleotide:</strong> $$N = 2A + 2G = A + T + G + C \\quad (A = T;\\; G = C;\\; A + G = \\frac{N}{2})$$',
          '<strong>Tỉ lệ phần trăm:</strong> $\\%A + \\%G = 50\\%$.',
          '<strong>Chiều dài ($L$), Số chu kì xoắn ($C$) & Liên kết Hydrogen ($H$):</strong> $$L = \\frac{N}{2} \\times 3,4\\text{ (\\AA)} \\quad ; \\quad C = \\frac{N}{20} \\quad ; \\quad H = 2A + 3G$$'
        ]],
        ['3. Hình họa Xoắn kép DNA & 3 loại RNA', [
          S('Cấu trúc xoắn kép 2 mạch của DNA với các cặp base bổ sung A=T (2 LK H) và G≡C (3 LK H):', 'bio_dna_structure', 'Cấu trúc xoắn kép DNA, chu kì 34 Å và công thức NTBS'),
          S('Phân biệt hình dạng và chức năng của 3 loại RNA mạch đơn (mRNA, tRNA, rRNA):', 'bio_rna_types', 'Cấu tạo 1 mạch (A, U, G, C) và vai trò của mRNA, tRNA, rRNA')
        ]],
        ['4. Gene, Chức năng DNA & Phân biệt RNA', [
          '<strong>Khái niệm Gene:</strong> Là một đoạn của phân tử DNA lưu giữ thông tin quy định một loại sản phẩm xác định (chuỗi polypeptide hoặc phân tử RNA).',
          '<strong>Chức năng DNA:</strong> Lưu giữ, bảo quản và truyền đạt thông tin di truyền qua các thế hệ; tính đa dạng và đặc thù của DNA là cơ sở ứng dụng <strong>xác định huyết thống, truy tìm dấu vết pháp y</strong>.',
          '<strong>RNA (1 mạch, đơn phân A, U, G, C):</strong> <strong>mRNA</strong> (truyền tin, làm khuôn dịch mã), <strong>tRNA</strong> (vận chuyển đặc hiệu amino acid), <strong>rRNA</strong> (kết hợp protein cấu tạo ribosome).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy số liên kết Hydrogen:</strong> Nhớ chắc <strong>A–T có 2 liên kết H</strong>, <strong>G–C có 3 liên kết H</strong> (DNA càng giàu cặp G–C thì càng bền nhiệt).',
          '⚠️ <strong>Bẫy đơn phân RNA:</strong> RNA có <strong>Uracil (U)</strong> thay cho Thymine (T) của DNA; RNA có cấu trúc <strong>1 mạch đơn</strong> nên không bắt buộc $A = U$ hay $G = C$.'
        ]]
      ]
    },

    b39: {
      goal: 'Mô tả 3 giai đoạn tái bản DNA theo nguyên tắc bổ sung và bán bảo toàn, nêu ý nghĩa kĩ thuật PCR và viết được trình tự mRNA từ mạch khuôn DNA trong quá trình phiên mã.',
      labId: 'dna', lab: 'dna',
      branches: [
        ['1. Quá trình Tái bản (Nhân đôi) DNA', [
          '<strong>Vị trí & Thời điểm:</strong> Diễn ra trong nhân tế bào (sinh vật nhân thực), trước khi tế bào bước vào phân chia.',
          '<strong>3 Giai đoạn chính:</strong><br/>1. <em>Tháo xoắn:</em> Enzyme phá vỡ liên kết hydrogen tách dần 2 mạch đơn DNA tạo chạc chữ Y.<br/>2. <em>Tổng hợp mạch mới:</em> Các nucleotide tự do trong môi trường liên kết với 2 mạch khuôn theo <strong>NTBS (A–T, G–C)</strong>.<br/>3. <em>Hình thành 2 DNA con:</em> Mỗi DNA con gồm <strong>1 mạch cũ của mẹ và 1 mạch mới tổng hợp</strong> (nguyên tắc <strong>bán bảo toàn</strong>).',
          '<strong>Kết quả & Ý nghĩa:</strong> Từ 1 DNA mẹ tạo ra <strong>2 DNA con giống hệt nhau và giống DNA mẹ</strong>; đảm bảo truyền đạt chính xác thông tin di truyền qua các thế hệ tế bào.'
        ]],
        ['2. Công thức tính nhanh Tái bản DNA & PCR', [
          '<strong>Sau $k$ lần tái bản từ 1 phân tử DNA:</strong> Tạo ra <strong>$2^k$ phân tử DNA con</strong>; tổng số nucleotide môi trường cung cấp là $N_{mt} = N \\cdot (2^k - 1)$ (tương tự $A_{mt} = A(2^k - 1)$, $G_{mt} = G(2^k - 1)$).',
          '<strong>Kĩ thuật PCR (Phản ứng chuỗi Polymerase):</strong> Nhân bản nhanh hàng triệu bản sao của một đoạn DNA đặc hiệu trong ống nghiệm (ứng dụng xét nghiệm bệnh truyền nhiễm, pháp y, chẩn đoán di truyền).'
        ]],
        ['3. Quá trình Phiên mã tạo RNA', [
          '<strong>Khái niệm:</strong> Là quá trình tổng hợp phân tử RNA (mRNA, tRNA, rRNA) dựa trên <strong>1 mạch khuôn của gene</strong> (DNA) nhờ enzyme RNA polymerase.',
          '<strong>Quy tắc NTBS trong Phiên mã (mạch gốc DNA $\\to$ mRNA):</strong> $$A_{\\text{gốc}} \\to U \\quad ; \\quad T_{\\text{gốc}} \\to A \\quad ; \\quad G_{\\text{gốc}} \\to C \\quad ; \\quad C_{\\text{gốc}} \\to G$$',
          '<strong>Số lượng nucleotide của mRNA:</strong> $rN = \\frac{N}{2}$ (bằng số nu trên 1 mạch của gene).'
        ]],
        ['4. Hình họa Tái bản chữ Y & Phiên mã', [
          S('So sánh cơ chế tái bản DNA (2 mạch đều làm khuôn) và phiên mã (chỉ 1 mạch gốc làm khuôn, dùng U thay T):', 'bio_dna_rep_trans', 'Tái bản DNA theo chạc chữ Y và quy tắc NTBS trong phiên mã')
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy NTBS khi viết mRNA:</strong> Gặp <strong>A</strong> trên mạch khuôn DNA phải viết thành <strong>U</strong> trên mRNA (rất nhiều bạn theo thói quen DNA viết nhầm thành T!).',
          '⚠️ <strong>Bẫy số mạch làm khuôn:</strong> Trong tái bản DNA, <strong>cả 2 mạch</strong> đều làm khuôn; trong phiên mã, chỉ có <strong>1 mạch gốc</strong> của gene làm khuôn.'
        ]]
      ]
    },

    b40: {
      goal: 'Nêu đặc điểm mã di truyền 64 codon, trình bày quá trình dịch mã tại ribosome và giải thích mối quan hệ thống nhất Gene (DNA) → mRNA → Protein → Tính trạng.',
      labId: 'dna', lab: 'dna', toolkitTab: 'bio',
      branches: [
        ['1. Mã di truyền (64 Codon bộ ba)', [
          '<strong>Khái niệm:</strong> Trình tự các nucleotide trên gene quy định trình tự amino acid trong chuỗi polypeptide; cứ <strong>3 nucleotide liên tiếp</strong> trên mRNA tạo thành <strong>1 bộ ba (codon)</strong>.',
          '<strong>Cấu trúc 64 codon ($4^3 = 64$):</strong><br/>• <strong>61 codon</strong> mã hóa 20 loại amino acid.<br/>• <strong>1 codon mở đầu:</strong> <strong><code>AUG</code></strong> (mã hóa Methionine — Met).<br/>• <strong>3 codon kết thúc:</strong> <strong><code>UAA, UAG, UGA</code></strong> (tín hiệu dừng dịch mã, <strong>không</strong> mã hóa amino acid).'
        ]],
        ['2. Quá trình Dịch mã (Tổng hợp chuỗi Polypeptide)', [
          '<strong>Vị trí:</strong> Diễn ra tại <strong>ribosome</strong> trong tế bào chất.',
          '<strong>Diễn biến:</strong> Ribosome gắn vào mRNA tại codon mở đầu <code>AUG</code> và trượt dọc theo mRNA theo từng bộ ba; phân tử <strong>tRNA</strong> mang amino acid tương ứng khớp <strong>anticodon</strong> bổ sung với <strong>codon</strong> trên mRNA ($A–U, G–C$); các amino acid nối với nhau bằng liên kết peptide.',
          '<strong>Kết thúc:</strong> Khi ribosome gặp một trong 3 codon kết thúc (<code>UAA, UAG, UGA</code>), quá trình dịch mã dừng lại, giải phóng chuỗi polypeptide.'
        ]],
        ['3. Hình họa Ribosome Dịch mã & Dòng thông tin', [
          S('Cơ chế ribosome trượt dọc mRNA dịch mã từng bộ ba và sơ đồ dòng thông tin di truyền:', 'bio_translation_flow', 'Dịch mã tại Ribosome và mối quan hệ Gene → mRNA → Protein → Tính trạng')
        ]],
        ['4. Mối quan hệ Gene → Tính trạng & Công thức', [
          '<strong>Sơ đồ cốt lõi:</strong> $$\\text{Gene (DNA)} \\xrightarrow{\\text{phiên mã}} \\text{mRNA} \\xrightarrow{\\text{dịch mã}} \\text{Protein} \\longrightarrow \\text{Tính trạng}$$',
          '<strong>Tính đa dạng sinh giới:</strong> Các cá thể khác nhau về trình tự nucleotide trên gene $\\to$ khác mRNA $\\to$ khác cấu trúc protein $\\to$ biểu hiện kiểu hình khác nhau (còn chịu thêm tác động của môi trường).',
          '<strong>Công thức tính nhanh số amino acid (có tính mở đầu, bỏ kết thúc):</strong> Tổng số bộ ba $= \\frac{rN}{3} = \\frac{N}{6}$; số amino acid cần môi trường cung cấp $= \\frac{rN}{3} - 1$; số amino acid trong phân tử protein hoàn chỉnh (cắt Met mở đầu) $= \\frac{rN}{3} - 2$.'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy 64 codon:</strong> KHÔNG phải cả 64 codon đều mã hóa amino acid — chỉ có <strong>61 codon mã hóa</strong>, trừ đi 3 bộ ba kết thúc (`UAA, UAG, UGA`).',
          '⚠️ <strong>Tra cứu & Mô phỏng nhanh:</strong> Dùng <strong>Toolkit Tab 4</strong> để tra 64 codon tức thì hoặc mở <strong>Mini-Lab DNA → Protein</strong> nhập thử bất kì đoạn DNA nào.'
        ]]
      ]
    },

    b41: {
      goal: 'Phát biểu khái niệm đột biến gene, phân biệt 3 dạng đột biến điểm (mất, thêm, thay thế 1 cặp nu) và phân tích ý nghĩa, tác hại của đột biến gene trong tự nhiên và chọn giống.',
      labId: 'dna', lab: 'dna',
      branches: [
        ['1. Khái niệm & Nguyên nhân Đột biến gene', [
          '<strong>Đột biến gene:</strong> Là những biến đổi trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide (liên quan đến <strong>1 cặp nu</strong> gọi là <strong>đột biến điểm</strong>).',
          '<strong>Nguyên nhân:</strong> Rối loạn sinh lí/hóa sinh nội bào khi tái bản DNA, hoặc do tác nhân môi trường (tia UV, tia X, tia phóng xạ, hóa chất độc hại như chất độc da cam/dioxin, virus...).',
          '<strong>Thể đột biến:</strong> Là những cá thể mang gene đột biến đã được <strong>biểu hiện ra kiểu hình</strong>.'
        ]],
        ['2. 3 Dạng Đột biến điểm & Hệ quả', [
          '<strong>1. Mất 1 cặp nucleotide:</strong> Chiều dài gene giảm $3,4\\text{ \\AA}$, giảm 2 hoặc 3 liên kết H; gây <strong>dịch khung đọc mã</strong> từ điểm đột biến trở về sau $\\to$ làm biến đổi hàng loạt amino acid.',
          '<strong>2. Thêm 1 cặp nucleotide:</strong> Chiều dài gene tăng $3,4\\text{ \\AA}$, tăng 2 hoặc 3 liên kết H; cũng gây <strong>dịch khung đọc mã</strong> làm thay đổi mạnh cấu trúc protein.',
          '<strong>3. Thay thế 1 cặp nucleotide:</strong> Chiều dài gene <strong>không đổi</strong>; thường chỉ ảnh hưởng tối đa <strong>1 bộ ba</strong> (đổi 1 amino acid, hoặc không đổi aa nếu đồng nghĩa, hoặc tạo mã kết thúc sớm). VD kinh điển: <strong>Bệnh thiếu máu hồng cầu hình liềm</strong> (thay cặp T–A bằng A–T ở gene $\\beta$-globin đổi Glu $\\to$ Val).'
        ]],
        ['3. Hình họa 3 Dạng Đột biến điểm', [
          S('Đối chiếu trực quan cấu trúc gene ban đầu với 3 dạng đột biến mất, thêm và thay thế 1 cặp nucleotide:', 'bio_gene_mutation', '3 dạng đột biến điểm: Mất 1 cặp nu, Thêm 1 cặp nu và Thay thế 1 cặp nu')
        ]],
        ['4. Ý nghĩa & Tác hại của Đột biến gene', [
          '<strong>Tính chất chung:</strong> Đa số đột biến gene là <strong>gene lặn</strong> và thường <strong>có hại</strong> cho bản thân sinh vật vì phá vỡ sự hài hòa vốn có trong kiểu gene (VD: bệnh bạch tạng, hồng cầu hình liềm, máu khó đông).',
          '<strong>Ý nghĩa tiến hóa & chọn giống:</strong> Tạo ra các allele mới làm tăng đa dạng di truyền, cung cấp <strong>nguồn nguyên liệu sơ cấp</strong> cho tiến hóa và chọn giống (VD: giống lúa đột biến CM5 chịu hạn, chịu mặn, năng suất cao; cây trồng kháng sâu bệnh).'
        ]],
        ['5. Bẫy đề & Trọng tâm vào 10', [
          '⚠️ <strong>Bẫy so sánh mức độ gây hại:</strong> Đột biến <strong>mất hoặc thêm 1 cặp nu</strong> ở gần đầu gene thường gây hậu quả nghiêm trọng hơn thay thế 1 cặp nu vì làm <strong>dịch toàn bộ khung đọc mã</strong> phía sau.',
          '⚠️ <strong>Thử trực tiếp trên Mini-Lab DNA → Protein:</strong> Chọn mẫu <em>Hồng cầu bình thường</em> vs <em>Hồng cầu hình liềm</em> hoặc bấm nút thử Mất / Thêm / Thay thế 1 nu để thấy ngay sự dịch khung!'
        ]]
      ]
    }
  };

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_BIO_1);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_BIO_1);
  }
})();
