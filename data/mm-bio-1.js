/**
 * X-Sci 9 Pro — Sơ đồ tư duy Sinh học 9 (Chương XI: Bài 36 → Bài 41)
 * Đường dẫn: data/mm-bio-1.js
 * Phong cách v1.0.2-GK-CK: Thẻ 5 nhánh • Từ khóa + Công thức + Mũi tên (→) • Trọng tâm GK/CK chuẩn SGK KNTT.
 */
(function () {
  const S = (text, svg, caption) => ({ text, t: text, svg, caption, cap: caption });

  const MM_BIO_1 = {
    b36: {
      goal: 'Nắm khái niệm Di truyền – Biến dị, phương pháp nghiên cứu của Mendel và hệ thống thuật ngữ, kí hiệu di truyền.',
      labId: 'punnett',
      branches: [
        ['1. Di truyền, Biến dị & Gene', [
          '<strong>Di truyền:</strong> Truyền đạt tính trạng bố mẹ, tổ tiên → con cháu.',
          '<strong>Biến dị:</strong> Con sinh ra có đặc điểm khác nhau & khác bố mẹ (2 hiện tượng song song gắn với sinh sản).',
          '<strong>Gene:</strong> Trung tâm của di truyền học → quy định các tính trạng.'
        ]],
        ['2. Phương pháp nghiên cứu Mendel', [
          '<strong>Đối tượng:</strong> Đậu Hà Lan (tự thụ phấn nghiêm ngặt, dễ tạo dòng thuần, vòng đời ngắn, 7 cặp tính trạng tương phản rõ).',
          '<strong>Quy trình:</strong> Tạo dòng thuần → lai 1 hoặc vài cặp tính trạng → dùng <strong>toán xác suất thống kê</strong> phân tích $F_1, F_2, F_3$.'
        ]],
        ['3. Thuật ngữ & Kí hiệu chuẩn', [
          '<strong>$P$:</strong> Bố mẹ • <strong>$P_{tc}$:</strong> Bố mẹ thuần chủng • <strong>$G$:</strong> Giao tử • <strong>$F_1, F_2$:</strong> Đời con 1, 2.',
          '<strong>Kiểu gene (KG):</strong> Tổ hợp gene ($AA, Aa, aa$) ↔ <strong>Kiểu hình (KH):</strong> Tính trạng biểu hiện (hoa tím, hoa trắng).',
          '<strong>Đồng hợp (thuần chủng):</strong> $AA, aa$ ↔ <strong>Dị hợp:</strong> $Aa$ • <strong>Allele:</strong> Các dạng khác nhau của cùng 1 gene.'
        ]],
        ['4. Sơ đồ lai cơ bản', [
          S('Kí hiệu sơ đồ lai và bảng tổ hợp giao tử Punnett:', 'bio_mendel_mono', 'Ptc: AA × aa → F1: 100% Aa → F2: 1AA : 2Aa : 1aa')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Hai cây cùng kiểu hình hoa tím thì chắc chắn cùng kiểu gene → <strong>Chốt:</strong> Hoa tím có thể là <strong>$AA$ hoặc $Aa$</strong>.',
          '⚠️ <strong>Hay gài:</strong> Gọi $AaBb$ là dòng thuần chủng → <strong>Chốt:</strong> Thuần chủng phải <strong>đồng hợp tất cả các cặp</strong> ($AABB, AAbb, aaBB, aabb$).'
        ]]
      ]
    },

    b37: {
      goal: 'Vận dụng Quy luật phân li, Phép lai phân tích và Quy luật phân li độc lập viết sơ đồ lai & tính tỉ lệ KG, KH.',
      labId: 'punnett',
      branches: [
        ['1. Quy luật phân li (Lai 1 cặp)', [
          '<strong>Nội dung:</strong> Mỗi allele trong cặp phân li đồng đều về mỗi giao tử ($Aa \\to 50\\%\\;A : 50\\%\\;a$).',
          '<strong>Sơ đồ chuẩn:</strong> $P_{tc}: AA \\times aa \\to F_1: 100\\%\\;Aa \\to F_2$: KG $1AA:2Aa:1aa$ | KH <strong>$3\\text{ trội}:1\\text{ lặn}$</strong>.',
          S('Bảng lưới Punnett phép lai 1 cặp tính trạng:', 'bio_mendel_mono', 'Aa × Aa → F2: 3 Trội (1AA : 2Aa) : 1 Lặn (1aa)')
        ]],
        ['2. Phép lai phân tích ($A\\_ \\times aa$)', [
          '<strong>Mục đích:</strong> Kiểm tra KG của cá thể trội là thuần chủng ($AA$) hay dị hợp ($Aa$).',
          '<strong>Biện luận:</strong> Con đồng tính ($100\\%$ trội) $\\Rightarrow AA$ • Con phân tính ($1:1$) $\\Rightarrow Aa$.'
        ]],
        ['3. Quy luật phân li độc lập (Lai 2 cặp)', [
          '<strong>Điều kiện:</strong> Các cặp allele nằm trên <strong>các cặp NST tương đồng khác nhau</strong>.',
          '<strong>Sơ đồ chuẩn ($AaBb \\times AaBb$):</strong> $16$ tổ hợp • $9$ KG • $4$ KH tỉ lệ <strong>$9:3:3:1 = (3:1)\\times(3:1)$</strong>.',
          '<strong>Biến dị tổ hợp:</strong> Xuất hiện KH mới (vàng–nhăn, xanh–trơn) làm nguồn nguyên liệu chọn giống & tiến hóa.'
        ]],
        ['4. Hình họa Tỉ lệ 9 : 3 : 3 : 1', [
          S('4 nhóm kiểu hình ở F₂ trong phép lai phân li độc lập:', 'bio_mendel_dihybrid', 'AaBb × AaBb → 9/16 A_B_ : 3/16 A_bb : 3/16 aaB_ : 1/16 aabb')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Trong $AaBb \\times AaBb$, bảo tỉ lệ KG $AaBb$ ở $F_2$ là $9/16$ → <strong>Chốt:</strong> $9/16$ là KH trội $A\\_B\\_$ ; KG $AaBb$ chỉ chiếm <strong>$4/16 = 1/4$</strong>.',
          '⚠️ <strong>Hay gài:</strong> Giải bài lai 2 cặp rối rắm → <strong>Chốt:</strong> Luôn <strong>tách riêng từng cặp</strong> tính trạng để tìm KG từng cặp rồi nhân ghép lại.'
        ]]
      ]
    },

    b38: {
      goal: 'Mô tả cấu trúc xoắn kép DNA, phân biệt 3 loại RNA, định nghĩa Gene và giải bài toán cấu trúc DNA.',
      labId: 'dna',
      branches: [
        ['1. Cấu trúc không gian DNA (Watson – Crick 1953)', [
          '<strong>Đơn phân (4 loại nu):</strong> <strong>A, T, G, C</strong> → 2 mạch xoắn kép song song (xoắn phải).',
          '<strong>Thông số chuẩn:</strong> $1\\text{ chu kì xoắn} = 10\\text{ cặp nu} = 20\\text{ nu} = 34\\text{ \\AA}$ • Đường kính $20\\text{ \\AA}$.',
          '<strong>NTBS:</strong> $A = T$ (<strong>2 LK hydrogen</strong>) • $G \\equiv C$ (<strong>3 LK hydrogen</strong>) → chức năng lưu giữ, bảo quản, truyền đạt TTDT.'
        ]],
        ['2. Bộ công thức bài tập DNA (Trọng tâm GK/CK)', [
          '<strong>Số nu & NTBS:</strong> $N = 2A + 2G$ ($A=T, G=C$; $A+G = N/2$; $\\%A + \\%G = 50\\%$).',
          '<strong>Chiều dài & Chu kì:</strong> $L = \\frac{N}{2} \\cdot 3,4\\text{ \\AA}$ • $C = \\frac{N}{20}$ • Khối lượng $M = N \\cdot 300\\text{ amu}$.',
          '<strong>Liên kết hydrogen:</strong> $$H = 2A + 3G = N + G$$ (tỉ lệ G–C càng cao → DNA càng bền nhiệt).'
        ]],
        ['3. Gene & 3 loại RNA (Mạch đơn)', [
          '<strong>Gene:</strong> 1 đoạn phân tử DNA mang thông tin mã hóa sản phẩm xác định (polypeptide hoặc RNA).',
          '<strong>RNA (1 mạch, 4 loại A, U, G, C):</strong> <strong>mRNA</strong> (truyền tin, làm khuôn dịch mã) • <strong>tRNA</strong> (vận chuyển amino acid) • <strong>rRNA</strong> (cấu tạo ribosome).'
        ]],
        ['4. Hình họa DNA & 3 loại RNA', [
          S('Cấu trúc xoắn kép DNA & công thức chuẩn:', 'bio_dna_structure', 'DNA: A=T (2 LK H), G≡C (3 LK H), 1 chu kì = 10 cặp nu = 34 Å'),
          S('Phân biệt 3 loại RNA trong tế bào:', 'bio_rna_types', 'mRNA (mạch thẳng) • tRNA (3 thùy) • rRNA (ribosome)')
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Đảo ngược số LK hydrogen ($A=T$ là 3 LK, $G\\equiv C$ là 2 LK) → <strong>Chốt:</strong> Nhớ mẹo <strong>AT–2, GC–3</strong>.',
          '⚠️ <strong>Hay gài:</strong> Áp dụng $A = U, G = C$ cho RNA mạch đơn → <strong>Chốt:</strong> RNA chỉ có <strong>1 mạch đơn</strong> nên KHÔNG bắt buộc $A = U$ hay $G = C$.'
        ]]
      ]
    },

    b39: {
      goal: 'So sánh Tái bản DNA và Phiên mã tạo RNA, nắm NTBS từng quá trình và công thức tính nu môi trường cung cấp.',
      labId: 'dna',
      branches: [
        ['1. Tái bản (Nhân đôi) DNA', [
          '<strong>Vị trí & Thời điểm:</strong> Trong nhân tế bào, ở kì trung gian trước phân bào.',
          '<strong>Mạch khuôn:</strong> Dùng <strong>CẢ 2 MẠCH</strong> DNA • <strong>2 nguyên tắc:</strong> <strong>NTBS</strong> ($A-T, G-C$) + <strong>Bán bảo toàn</strong> (1 mạch cũ + 1 mạch mới).',
          '<strong>Kết quả sau $k$ lần tái bản:</strong> Tạo $2^k$ DNA con giống mẹ (luôn có $2$ DNA chứa mạch cũ) • $N_{mt} = N(2^k - 1)$.'
        ]],
        ['2. Phiên mã (Tổng hợp RNA)', [
          '<strong>Mạch khuôn:</strong> Chỉ dùng <strong>1 MẠCH GỐC</strong> của gene • <strong>Enzyme:</strong> RNA polymerase.',
          '<strong>NTBS phiên mã:</strong> $$A_{\\text{gốc}} \\to U \\quad|\\quad T_{\\text{gốc}} \\to A \\quad|\\quad G_{\\text{gốc}} \\to C \\quad|\\quad C_{\\text{gốc}} \\to G$$',
          '<strong>Công thức:</strong> $rN = \\frac{N}{2}$ • Phiên mã $k$ lần cần $rN_{mt} = k \\cdot rN$.'
        ]],
        ['3. Hình họa Tái bản & Phiên mã', [
          S('Đối chiếu cơ chế Tái bản DNA (chạc chữ Y) và Phiên mã:', 'bio_dna_rep_trans', 'Tái bản dùng 2 mạch (A–T) ↔ Phiên mã dùng 1 mạch gốc (A→U)')
        ]],
        ['4. Ý nghĩa sinh học & Kĩ thuật PCR', [
          '<strong>Tái bản DNA:</strong> Đảm bảo truyền đạt chính xác, ổn định TTDT qua các thế hệ tế bào.',
          '<strong>Kĩ thuật PCR:</strong> Nhân bản nhanh đoạn DNA trong ống nghiệm ($k$ chu kì $\\to 2^k$ bản sao) → ứng dụng xét nghiệm y học, pháp y.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Viết mRNA phiên mã từ A(gốc) ra T → <strong>Chốt:</strong> RNA không có T, gặp A trên mạch gốc DNA phải viết <strong>U</strong>.',
          '⚠️ <strong>Hay gài:</strong> Tính $N_{mt} = N \\cdot 2^k$ → <strong>Chốt:</strong> Phải <strong>trừ 1</strong> ($N_{mt} = N(2^k - 1)$) vì 2 mạch cũ của DNA mẹ đã có sẵn.'
        ]]
      ]
    },

    b40: {
      goal: 'Nắm đặc điểm mã di truyền (64 codon), cơ chế Dịch mã tại Ribosome và dòng thông tin Gene → mRNA → Protein → Tính trạng.',
      labId: 'dna',
      toolkitTab: 'bio',
      branches: [
        ['1. Mã di truyền (Mã bộ ba)', [
          'Cứ <strong>3 nucleotide liên tiếp</strong> trên mRNA tạo 1 <strong>codon</strong> $\\Rightarrow 4^3 = 64$ codon.',
          '<strong>61 codon</strong> mã hóa 20 loại amino acid (mở đầu: <strong><code>AUG</code> = Met</strong>).',
          '<strong>3 codon kết thúc (không mã hóa aa):</strong> <strong><code>UAA, UAG, UGA</code></strong>.'
        ]],
        ['2. Cơ chế Dịch mã tại Ribosome', [
          '<strong>Địa điểm:</strong> Tại <strong>ribosome</strong> trong tế bào chất.',
          '<strong>Diễn biến:</strong> Ribosome gắn <code>AUG</code> → trượt từng bộ ba → <strong>tRNA</strong> mang aa khớp bổ sung <strong>anticodon – codon</strong> ($A-U, G-C$) → nối liên kết peptide → gặp mã kết thúc thì dừng, giải phóng chuỗi polypeptide.'
        ]],
        ['3. Dòng thông tin di truyền & Công thức', [
          '$$\\text{Gene (DNA)} \\xrightarrow{\\text{phiên mã}} \\text{mRNA} \\xrightarrow{\\text{dịch mã}} \\text{Protein} \\longrightarrow \\text{Tính trạng}$$',
          '<strong>Số bộ ba:</strong> $\\frac{rN}{3}$ • <strong>Số aa môi trường cung cấp:</strong> $\\frac{rN}{3} - 1$ • <strong>Số aa protein hoàn chỉnh (cắt Met):</strong> $\\frac{rN}{3} - 2$.'
        ]],
        ['4. Hình họa Dịch mã & Tính đa dạng', [
          S('Quá trình dịch mã tại ribosome và dòng thông tin di truyền:', 'bio_translation_flow', 'Gene → mRNA → Protein → Tính trạng (61 codon mã hóa aa + 3 codon kết thúc)'),
          'Khác trình tự nu trên gene → khác protein → tạo tính đa dạng cá thể (kiểu hình còn chịu tác động môi trường).'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Cả 64 codon đều mã hóa amino acid → <strong>Chốt:</strong> Chỉ có <strong>61 codon</strong> mã hóa aa (trừ 3 mã kết thúc UAA, UAG, UGA).',
          '⚠️ <strong>Hay gài:</strong> Nhầm giữa số aa môi trường cung cấp ($-1$) và số aa protein hoàn chỉnh ($-2$) → <strong>Chốt:</strong> Đọc kĩ đề hỏi <em>môi trường cung cấp</em> hay <em>protein hoàn chỉnh</em>.'
        ]]
      ]
    },

    b41: {
      goal: 'Phân biệt 3 dạng đột biến điểm (mất, thêm, thay thế 1 cặp nu), nguyên nhân và ý nghĩa – tác hại của đột biến gene.',
      labId: 'dna',
      branches: [
        ['1. Khái niệm Đột biến gene & Thể đột biến', [
          '<strong>Đột biến gene:</strong> Biến đổi cấu trúc gene liên quan 1 hoặc một số cặp nu (1 cặp nu = <strong>đột biến điểm</strong>).',
          '<strong>Thể đột biến:</strong> Cá thể mang gene đột biến <strong>đã biểu hiện ra kiểu hình</strong>.'
        ]],
        ['2. 3 dạng Đột biến điểm', [
          '<strong>Mất 1 cặp nu:</strong> $L$ giảm $3,4\\text{ \\AA}$, $H$ giảm 2 hoặc 3 → <strong>dịch khung đọc mã</strong> (hậu quả nặng).',
          '<strong>Thêm 1 cặp nu:</strong> $L$ tăng $3,4\\text{ \\AA}$, $H$ tăng 2 hoặc 3 → <strong>dịch khung đọc mã</strong> (hậu quả nặng).',
          '<strong>Thay thế 1 cặp nu:</strong> $L$ <strong>không đổi</strong>, $H$ đổi $0$ hoặc $\\pm 1$ → tối đa đổi 1 bộ ba (VD: Hồng cầu hình liềm Glu → Val).'
        ]],
        ['3. Hình họa 3 dạng Đột biến điểm', [
          S('So sánh nhanh Mất, Thêm và Thay thế 1 cặp nucleotide:', 'bio_gene_mutation', 'Mất/Thêm 1 cặp nu → dịch khung đọc mã • Thay thế → L không đổi')
        ]],
        ['4. Nguyên nhân & Vai trò', [
          '<strong>Nguyên nhân:</strong> Tự phát (sai sót tái bản) hoặc tác nhân vật lí (UV, tia X, phóng xạ), hóa học (dioxin), sinh học (virus).',
          '<strong>Ý nghĩa:</strong> Đa số lặn, có hại cho cá thể nhưng tạo <strong>allele mới</strong> → nguồn nguyên liệu sơ cấp cho tiến hóa & chọn giống.'
        ]],
        ['5. Bẫy kiểm tra GK/CK & Lưu ý', [
          '⚠️ <strong>Hay gài:</strong> Cá thể dị hợp $Aa$ mang allele đột biến lặn $a$ đã gọi là thể đột biến → <strong>Chốt:</strong> Chưa biểu hiện ra KH nên <strong>CHƯA</strong> gọi là thể đột biến.',
          '⚠️ <strong>Hay gài:</strong> Thay thế cặp A–T bằng G–C làm $H$ giảm 1 → <strong>Chốt:</strong> A–T (2 LK) → G–C (3 LK) làm $H$ <strong>tăng 1</strong>; ngược lại G–C → A–T làm $H$ <strong>giảm 1</strong>.'
        ]]
      ]
    }
};

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerMindmap === 'function') window.XSCI9.registerMindmap(MM_BIO_1);
    else if (typeof window.XSCI9.registerMindmaps === 'function') window.XSCI9.registerMindmaps(MM_BIO_1);
  }
})();
