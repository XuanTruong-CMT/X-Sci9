/**
 * X-Sci 9 Pro — Bộ Công cụ Tra cứu & Tính nhanh 5 Tab (Toolkit)
 * Đường dẫn: js/toolkit.js
 * 5 Tab: (1) Vật lí (4 vòng màu điện trở, quy đổi, công thức) | (2) Hóa 1 (Dãy HĐHH, Độ cồn, Mol) |
 *        (3) Hóa 2 (Cân bằng PTHH phổ biến & Tính nhanh đkc 24,79) | (4) Sinh học (64 Codon & Bộ NST 2n) |
 *        (5) Bẫy đề hay sai (24 bẫy trọng tâm Vật lí – Hóa học – Sinh học).
 */
(function () {
  const TRAPS = [
    { sub:'physics', title:'Tốc độ tăng 2 lần → Động năng tăng mấy lần?', wrong:'Tăng 2 lần', right:'Tăng 2² = 4 lần (Wđ = ½mv² tỉ lệ bình phương tốc độ).' },
    { sub:'physics', title:'Công cơ học khi xách cặp đi đều ngang', wrong:'A = P·s > 0', right:'A = 0 J vì trọng lực P ⊥ phương dịch chuyển s.' },
    { sub:'physics', title:'Góc tới i trong khúc xạ ánh sáng', wrong:'Góc hợp bởi tia tới và mặt phân cách', right:'Góc hợp bởi tia tới và PHÁP TUYẾN tại điểm tới.' },
    { sub:'physics', title:'Ánh sáng đi từ không khí vào nước có PXTP?', wrong:'Có khi i đủ lớn', right:'KHÔNG BAO GIỜ vì điều kiện bắt buộc là n₁ > n₂.' },
    { sub:'physics', title:'Chiếu ánh sáng đỏ vào lá xanh lục', wrong:'Thấy lá màu đỏ hoặc vàng', right:'Thấy màu ĐEN (lá lục hấp thụ ánh sáng đỏ).' },
    { sub:'physics', title:'Đổi tiết diện dây dẫn từ mm² sang m²', wrong:'1 mm² = 10⁻³ m²', right:'1 mm² = 10⁻⁶ m² (chia cho 1.000.000).' },
    { sub:'physics', title:'Điện trở R phụ thuộc vào U và I?', wrong:'Tăng U làm tăng R', right:'R KHÔNG phụ thuộc U, I (chỉ phụ thuộc ρ, l, S, t°).' },
    { sub:'physics', title:'Quy đổi 1 kWh (1 số điện) sang Jun', wrong:'1000 J hoặc 3600 J', right:'1 kWh = 3,6·10⁶ J (3.600.000 J).' },
    { sub:'physics', title:'Dòng xoay chiều 50 Hz đổi chiều mấy lần/s?', wrong:'50 lần/giây', right:'100 lần/giây (mỗi chu kì đổi chiều 2 lần).' },
    { sub:'chemistry', title:'Thể tích 1 mol khí ở đkc (GDPT 2018)', wrong:'22,4 L/mol', right:'24,79 L/mol (ở 25°C, 1 bar).' },
    { sub:'chemistry', title:'Hóa trị của Sắt khi + HCl và + Cl₂', wrong:'Đều tạo FeCl₃', right:'Fe + 2HCl → FeCl₂ (II); 2Fe + 3Cl₂ → 2FeCl₃ (III).' },
    { sub:'chemistry', title:'Thả Na vào dung dịch CuSO₄', wrong:'Na đẩy Cu tạo kết tủa đỏ', right:'Na + H₂O → NaOH + H₂↑; sau đó tạo kết tủa xanh lam Cu(OH)₂↓.' },
    { sub:'chemistry', title:'Hợp chất chứa Carbon có phải đều là HCHC?', wrong:'Đúng (kể cả CO₂, CaCO₃)', right:'CO, CO₂, H₂CO₃, muối carbonate (CaCO₃, NaHCO₃) là VÔ CƠ.' },
    { sub:'chemistry', title:'Phân biệt C₂H₅OH và CH₃COOH bằng Na', wrong:'Dùng Na được', right:'KHÔNG dùng Na (cả hai đều sinh H₂↑); dùng quỳ tím hoặc CaCO₃.' },
    { sub:'chemistry', title:'Saccharose có tráng bạc không?', wrong:'Có trực tiếp', right:'Không trực tiếp, nhưng SAU KHI thủy phân (glu+fru) thì có.' },
    { sub:'chemistry', title:'Tinh bột và Cellulose có phải đồng phân?', wrong:'Phải (cùng (C₆H₁₀O₅)ₙ)', right:'KHÔNG phải đồng phân vì số mắt xích m ≫ n khác xa nhau.' },
    { sub:'chemistry', title:'Kim loại nhiều nhất vỏ Trái Đất', wrong:'Sắt (Fe) hoặc Oxygen', right:'Nhôm Al (8,23%) > Sắt Fe (5,63%); Oxygen là phi kim.' },
    { sub:'biology', title:'NTBS khi phiên mã DNA gốc → mRNA', wrong:'A(gốc) → T', right:'A(gốc) → U (RNA dùng Uracil thay Thymine).' },
    { sub:'biology', title:'Trong 64 codon có bao nhiêu codon mã hóa aa?', wrong:'Cả 64 codon', right:'61 codon (trừ 3 mã kết thúc UAA, UAG, UGA).' },
    { sub:'biology', title:'Cà chua & Lúa nước cùng 2n = 24', wrong:'Có chung bộ NST', right:'Khác nhau hoàn toàn về hình dạng, kích thước và cấu trúc gene.' },
    { sub:'biology', title:'Số lần nhân đôi NST trong Giảm phân', wrong:'2 lần (GP I & GP II)', right:'Chỉ nhân đôi ĐÚNG 1 LẦN trước GP I, phân bào 2 lần.' },
    { sub:'biology', title:'Kết hôn cận huyết gây bệnh di truyền do đâu?', wrong:'Tạo đột biến mới', right:'Tăng xác suất các allele lặn có hại sẵn có gặp nhau thành aa.' },
    { sub:'biology', title:'Vi khuẩn kháng kháng sinh hình thành thế nào?', wrong:'Kháng sinh tạo đột biến', right:'Đột biến kháng sẵn có ngẫu nhiên; kháng sinh chỉ chọn lọc giữ lại.' },
    { sub:'biology', title:'Nhân tố tiến hóa KHÔNG làm đổi tần số allele', wrong:'Chọn lọc tự nhiên', right:'Giao phối không ngẫu nhiên (chỉ tăng đồng hợp, giảm dị hợp).' }
  ];

  const CODONS = {
    UUU:'Phe',UUC:'Phe',UUA:'Leu',UUG:'Leu',CUU:'Leu',CUC:'Leu',CUA:'Leu',CUG:'Leu',
    AUU:'Ile',AUC:'Ile',AUA:'Ile',AUG:'Met (Mở đầu)',GUU:'Val',GUC:'Val',GUA:'Val',GUG:'Val',
    UCU:'Ser',UCC:'Ser',UCA:'Ser',UCG:'Ser',CCU:'Pro',CCC:'Pro',CCA:'Pro',CCG:'Pro',
    ACU:'Thr',ACC:'Thr',ACA:'Thr',ACG:'Thr',GCU:'Ala',GCC:'Ala',GCA:'Ala',GCG:'Ala',
    UAU:'Tyr',UAC:'Tyr',UAA:'STOP',UAG:'STOP',CAU:'His',CAC:'His',CAA:'Gln',CAG:'Gln',
    AAU:'Asn',AAC:'Asn',AAA:'Lys',AAG:'Lys',GAU:'Asp',GAC:'Asp',GAA:'Glu',GAG:'Glu',
    UGU:'Cys',UGC:'Cys',UGA:'STOP',UGG:'Trp',CGU:'Arg',CGC:'Arg',CGA:'Arg',CGG:'Arg',
    AGU:'Ser',AGC:'Ser',AGA:'Arg',AGG:'Arg',GGU:'Gly',GGC:'Gly',GGA:'Gly',GGG:'Gly'
  };

  const EQ_BANK = [
    ['Fe + HCl', 'Fe + 2HCl → FeCl₂ + H₂↑ (sắt hóa trị II)'],
    ['Fe + Cl2', '2Fe + 3Cl₂ —(t°)→ 2FeCl₃ (sắt hóa trị III)'],
    ['Fe + O2', '3Fe + 2O₂ —(t°)→ Fe₃O₄'],
    ['Al + HCl', '2Al + 6HCl → 2AlCl₃ + 3H₂↑'],
    ['Na + H2O', '2Na + 2H₂O → 2NaOH + H₂↑'],
    ['Fe2O3 + CO', 'Fe₂O₃ + 3CO —(t°)→ 2Fe + 3CO₂'],
    ['Al2O3', '2Al₂O₃ —(đpnc, cryolite)→ 4Al + 3O₂↑'],
    ['CH4 + O2', 'CH₄ + 2O₂ —(t°)→ CO₂ + 2H₂O'],
    ['C2H4 + Br2', 'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br (mất màu)'],
    ['C2H4 + O2', 'C₂H₄ + 3O₂ —(t°)→ 2CO₂ + 2H₂O'],
    ['C2H5OH + Na', '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑'],
    ['CH3COOH + C2H5OH', 'CH₃COOH + C₂H₅OH ⇌(H₂SO₄ đặc, t°) CH₃COOC₂H₅ + H₂O'],
    ['CH3COOH + CaCO3', '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O'],
    ['C6H12O6 + Ag2O', 'C₆H₁₂O₆ + Ag₂O —(NH₃, t°)→ C₆H₁₂O₇ + 2Ag↓'],
    ['C6H12O6 len men', 'C₆H₁₂O₆ —(enzyme)→ 2C₂H₅OH + 2CO₂↑'],
    ['C12H22O11 + H2O', 'C₁₂H₂₂O₁₁ + H₂O —(acid, t°)→ C₆H₁₂O₆(glu) + C₆H₁₂O₆(fru)'],
    ['CaCO3', 'CaCO₃ —(t°)→ CaO + CO₂↑']
  ];

  const COLORS = [
    ['Đen',0,'#111827',1],['Nâu',1,'#78350f',10],['Đỏ',2,'#dc2626',100],['Cam',3,'#ea580c',1e3],
    ['Vàng',4,'#eab308',1e4],['Lục',5,'#16a34a',1e5],['Lam',6,'#2563eb',1e6],['Tím',7,'#7c3aed',1e7],
    ['Xám',8,'#64748b',1],['Trắng',9,'#f8fafc',1]
  ];

  function renderToolkit(container, initTab) {
    let tab = initTab || 'phy';
    let b1 = 2, b2 = 7, b3 = 3; // 27 kΩ default
    let eqQ = '', codonQ = '', trapSub = 'all';

    function draw() {
      const tabs = [
        ['phy', '⚡ Vật lí 9'],
        ['chem1', '⚗️ Hóa học 1'],
        ['chem2', '🧪 PTHH & Mol'],
        ['bio', '🧬 Sinh học 9'],
        ['traps', `⚠️ 24 Bẫy đề`]
      ];
      const nav = tabs.map(([k, l]) => `<button data-tk="${k}" class="tk-tab px-3 py-1.5 rounded-xl text-xs font-extrabold ${tab===k?'bg-blue-600 text-white shadow-sm':'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'}">${l}</button>`).join('');

      let body = '';
      if (tab === 'phy') {
        const val = (b1 * 10 + b2) * COLORS[b3][3];
        const fmtR = val >= 1e6 ? (val/1e6)+' MΩ' : val >= 1e3 ? (val/1e3)+' kΩ' : val+' Ω';
        body = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="bg-white rounded-2xl border p-4 space-y-3">
              <div class="font-black text-sm text-blue-900">🎨 Đọc điện trở 4 vòng màu</div>
              <div class="h-14 rounded-xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center gap-4 px-6">
                <div class="w-4 h-12 rounded" style="background:${COLORS[b1][2]}"></div>
                <div class="w-4 h-12 rounded" style="background:${COLORS[b2][2]}"></div>
                <div class="w-4 h-12 rounded" style="background:${COLORS[b3][2]}"></div>
                <div class="w-3 h-12 rounded bg-yellow-400 border border-yellow-600 ml-3"></div>
              </div>
              <div class="grid grid-cols-3 gap-2">
                <label class="font-bold">Vòng 1<select id="tk-b1" class="w-full mt-1 p-1.5 rounded-lg border">${COLORS.map((c,i)=>`<option value="${i}" ${i===b1?'selected':''}>${c[0]} (${c[1]})</option>`).join('')}</select></label>
                <label class="font-bold">Vòng 2<select id="tk-b2" class="w-full mt-1 p-1.5 rounded-lg border">${COLORS.map((c,i)=>`<option value="${i}" ${i===b2?'selected':''}>${c[0]} (${c[1]})</option>`).join('')}</select></label>
                <label class="font-bold">Hệ số nhân<select id="tk-b3" class="w-full mt-1 p-1.5 rounded-lg border">${COLORS.slice(0,8).map((c,i)=>`<option value="${i}" ${i===b3?'selected':''}>${c[0]} (×10^${i})</option>`).join('')}</select></label>
              </div>
              <div class="p-3 rounded-xl bg-blue-50 border border-blue-200 text-center font-black text-base text-blue-900">Trị số: ${fmtR} ± 5%</div>
            </div>
            <div class="bg-white rounded-2xl border p-4 space-y-2">
              <div class="font-black text-sm text-slate-900">📐 Quy đổi &amp; Hằng số Vật lí 9</div>
              <ul class="space-y-1.5 text-slate-700 font-semibold">
                <li>• <strong>Tốc độ:</strong> $1\\text{ m/s} = 3,6\\text{ km/h}$ (đổi km/h → m/s: chia $3,6$)</li>
                <li>• <strong>Công &amp; Công suất:</strong> $1\\text{ HP} = 746\\text{ W}$ | $1\\text{ cal} = 4,186\\text{ J}$ | $1\\text{ BTU} = 1055\\text{ J}$</li>
                <li>• <strong>Điện năng:</strong> $1\\text{ kWh} = 3,6\\cdot 10^6\\text{ J}$ | $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$</li>
                <li>• <strong>Điện trở suất ($\\rho$):</strong> Ag $1,6\\cdot 10^{-8}$ | Cu $1,7\\cdot 10^{-8}$ | Al $2,8\\cdot 10^{-8}$ | Nicrôm $1,1\\cdot 10^{-6}\\ \\Omega\\text{m}$</li>
                <li>• <strong>Chiết suất ($n$):</strong> Không khí $1$ | Nước $1,333$ ($i_{th}\\approx 48,6^\\circ$) | Thủy tinh $1,5$ ($i_{th}\\approx 41,8^\\circ$) | Kim cương $2,417$</li>
              </ul>
            </div>
          </div>`;
      } else if (tab === 'chem1') {
        body = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="bg-white rounded-2xl border p-4 space-y-2">
              <div class="font-black text-sm text-emerald-900">📊 Dãy HĐHH &amp; Khối lượng mol hay dùng</div>
              <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 font-black text-center text-amber-950">K · Na · Ca · Mg · Al · Zn · Fe · Pb · (H) · Cu · Ag · Au</div>
              <div class="grid grid-cols-2 gap-1.5 font-semibold text-slate-700 pt-1">
                <div>• $\\ce{CH4}$ = 16 | $\\ce{C2H4}$ = 28</div><div>• $\\ce{C2H5OH}$ = 46 | $\\ce{CH3COOH}$ = 60</div>
                <div>• $\\ce{CH3COOC2H5}$ = 88 | Glycerol = 92</div><div>• Glucose $\\ce{C6H12O6}$ = 180</div>
                <div>• Saccharose $\\ce{C12H22O11}$ = 342</div><div>• Mắt xích Tinh bột $\\ce{C6H10O5}$ = 162</div>
                <div>• Fe = 56, Cu = 64, Zn = 65, Ag = 108</div><div>• $\\ce{Fe2O3}$ = 160, $\\ce{Al2O3}$ = 102, $\\ce{CaCO3}$ = 100</div>
              </div>
            </div>
            <div class="bg-white rounded-2xl border p-4 space-y-2.5">
              <div class="font-black text-sm text-blue-900">🍷 Máy tính nhanh Độ cồn &amp; Thể tích khí đkc</div>
              <div class="grid grid-cols-2 gap-2">
                <label class="font-bold">V dung dịch (mL)<input id="tk-vdd" type="number" value="250" class="w-full mt-1 p-1.5 rounded-lg border font-mono"/></label>
                <label class="font-bold">Độ cồn (°)<input id="tk-deg" type="number" value="40" class="w-full mt-1 p-1.5 rounded-lg border font-mono"/></label>
              </div>
              <div id="tk-alc-out" class="p-2.5 rounded-xl bg-blue-50 border border-blue-200 font-bold text-blue-900">V cồn nguyên chất = 100 mL (m ≈ 80 g với D = 0,8 g/mL)</div>
              <div class="grid grid-cols-2 gap-2 pt-1">
                <label class="font-bold">Số mol khí n (mol)<input id="tk-n" type="number" step="0.05" value="0.2" class="w-full mt-1 p-1.5 rounded-lg border font-mono"/></label>
                <div id="tk-v-out" class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 font-black text-emerald-900 flex items-center justify-center">V (đkc) = 4,958 L</div>
              </div>
            </div>
          </div>`;
      } else if (tab === 'chem2') {
        const filtered = EQ_BANK.filter(([k, v]) => !eqQ || (k + ' ' + v).toLowerCase().includes(eqQ.toLowerCase()));
        body = `
          <div class="bg-white rounded-2xl border p-4 space-y-3 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-black text-sm text-slate-900">🧪 Tra cứu nhanh 17 Phương trình Hóa học trọng tâm KHTN 9</div>
              <input id="tk-eq-q" type="text" value="${eqQ}" placeholder="Lọc theo chất (VD: Fe, C2H4, Ag, CaCO3)..." class="p-2 rounded-xl border w-64 text-xs font-semibold"/>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-1">
              ${filtered.map(([k, v]) => `<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold text-slate-800">${v}</div>`).join('')}
            </div>
          </div>`;
      } else if (tab === 'bio') {
        const cKey = codonQ.trim().toUpperCase().replace(/T/g, 'U');
        const cRes = cKey.length === 3 ? (CODONS[cKey] || 'Không hợp lệ') : 'Nhập 3 chữ cái (VD: AUG, UAA, GCU)...';
        body = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="bg-white rounded-2xl border p-4 space-y-3">
              <div class="font-black text-sm text-emerald-900">🧬 Tra cứu tức thì 64 Codon (mRNA)</div>
              <input id="tk-cod" type="text" maxlength="3" value="${codonQ}" placeholder="Nhập bộ ba (VD: AUG, UAA, GUG)..." class="w-full p-2.5 rounded-xl border font-mono text-sm font-black uppercase"/>
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center font-black text-base text-emerald-900">${cKey.length===3 ? `${cKey} → ${cRes}` : cRes}</div>
              <div class="text-[11px] text-slate-600 font-semibold">• 1 mã mở đầu: <strong>AUG (Met)</strong> • 3 mã kết thúc: <strong>UAA, UAG, UGA</strong> (61 mã hóa aa)</div>
            </div>
            <div class="bg-white rounded-2xl border p-4 space-y-2">
              <div class="font-black text-sm text-slate-900">🧫 Bộ NST lưỡng bội (2n) đặc trưng loài</div>
              <div class="grid grid-cols-2 gap-1.5 font-semibold text-slate-700">
                <div>• Ruồi giấm: <strong>2n = 8</strong></div><div>• Đậu Hà Lan: <strong>2n = 14</strong></div>
                <div>• Ngô: <strong>2n = 20</strong></div><div>• Dưa hấu: <strong>2n = 22</strong></div>
                <div>• Cà chua: <strong>2n = 24</strong></div><div>• Lúa nước: <strong>2n = 24</strong></div>
                <div>• Người: <strong>2n = 46</strong></div><div>• Tinh tinh: <strong>2n = 48</strong></div>
                <div>• Gà / Chó: <strong>2n = 78</strong></div><div>• Công thức DNA: L = (N/2)·3,4 Å</div>
              </div>
            </div>
          </div>`;
      } else if (tab === 'traps') {
        const list = TRAPS.filter(t => trapSub === 'all' || t.sub === trapSub);
        body = `
          <div class="space-y-3 text-xs">
            <div class="flex flex-wrap gap-1.5">
              ${[['all','Tất cả (24)'],['physics','⚡ Vật lí (9)'],['chemistry','⚗️ Hóa học (8)'],['biology','🧬 Sinh học (7)']].map(([k,l])=>`<button data-ts="${k}" class="tk-ts px-3 py-1 rounded-xl font-extrabold ${trapSub===k?'bg-slate-900 text-white':'bg-white border text-slate-700'}">${l}</button>`).join('')}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-96 overflow-y-auto pr-1">
              ${list.map(t => `<div class="bg-white rounded-2xl border p-3 space-y-1">
                <div class="font-black text-slate-900">⚠️ ${t.title}</div>
                <div class="text-rose-700 font-semibold">❌ Hay nhầm: ${t.wrong}</div>
                <div class="text-emerald-800 font-bold">✅ Chuẩn SGK: ${t.right}</div>
              </div>`).join('')}
            </div>
          </div>`;
      }

      container.innerHTML = `<div class="space-y-3"><div class="flex flex-wrap gap-1.5">${nav}</div>${body}</div>`;
      if (window.XSCI9 && window.XSCI9.utils && window.XSCI9.utils.renderMath) window.XSCI9.utils.renderMath(container);

      container.querySelectorAll('.tk-tab').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tk; draw(); }));
      container.querySelectorAll('.tk-ts').forEach(b => b.addEventListener('click', () => { trapSub = b.dataset.ts; draw(); }));
      const s1 = container.querySelector('#tk-b1'), s2 = container.querySelector('#tk-b2'), s3 = container.querySelector('#tk-b3');
      if (s1) s1.addEventListener('change', e => { b1 = +e.target.value; draw(); });
      if (s2) s2.addEventListener('change', e => { b2 = +e.target.value; draw(); });
      if (s3) s3.addEventListener('change', e => { b3 = +e.target.value; draw(); });
      const vdd = container.querySelector('#tk-vdd'), deg = container.querySelector('#tk-deg'), nIn = container.querySelector('#tk-n');
      const updAlc = () => {
        if (!vdd || !deg) return;
        const vc = (+vdd.value || 0) * (+deg.value || 0) / 100;
        const out = container.querySelector('#tk-alc-out');
        if (out) out.textContent = `V cồn nguyên chất = ${vc.toFixed(1)} mL (m ≈ ${(vc*0.8).toFixed(1)} g với D = 0,8 g/mL)`;
      };
      if (vdd) vdd.addEventListener('input', updAlc);
      if (deg) deg.addEventListener('input', updAlc);
      if (nIn) nIn.addEventListener('input', () => {
        const out = container.querySelector('#tk-v-out');
        if (out) out.textContent = `V (đkc) = ${((+nIn.value || 0) * 24.79).toFixed(3)} L`;
      });
      const eqIn = container.querySelector('#tk-eq-q');
      if (eqIn) eqIn.addEventListener('input', e => { eqQ = e.target.value; draw(); const el = container.querySelector('#tk-eq-q'); if (el) { el.focus(); el.setSelectionRange(eqQ.length, eqQ.length); } });
      const codIn = container.querySelector('#tk-cod');
      if (codIn) codIn.addEventListener('input', e => { codonQ = e.target.value; draw(); const el = container.querySelector('#tk-cod'); if (el) { el.focus(); el.setSelectionRange(codonQ.length, codonQ.length); } });
    }
    draw();
  }

  if (window.XSCI9) {
    window.XSCI9.TRAPS_DATA = TRAPS;
    if (typeof window.XSCI9.registerToolkit === 'function') window.XSCI9.registerToolkit({ render: renderToolkit, traps: TRAPS, codons: CODONS });
    window.XSCI9.TOOLKIT = { render: renderToolkit, traps: TRAPS, codons: CODONS };
  }
})();
