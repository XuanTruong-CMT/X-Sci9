/**
 * X-Sci 9 Pro — 2 Mini-Lab Sinh học: Lưới Punnett (Mendel & Giới tính) và Mô phỏng DNA → Protein
 * Đường dẫn: js/lab-bio.js (v1.0.2 — Đã chuẩn hóa chuỗi beta-globin người Glu ↔ Val)
 */
(function () {
  const FULL_CODONS = {
    UUU:'Phe',UUC:'Phe',UUA:'Leu',UUG:'Leu',CUU:'Leu',CUC:'Leu',CUA:'Leu',CUG:'Leu',
    AUU:'Ile',AUC:'Ile',AUA:'Ile',AUG:'Met',GUU:'Val',GUC:'Val',GUA:'Val',GUG:'Val',
    UCU:'Ser',UCC:'Ser',UCA:'Ser',UCG:'Ser',CCU:'Pro',CCC:'Pro',CCA:'Pro',CCG:'Pro',
    ACU:'Thr',ACC:'Thr',ACA:'Thr',ACG:'Thr',GCU:'Ala',GCC:'Ala',GCA:'Ala',GCG:'Ala',
    UAU:'Tyr',UAC:'Tyr',UAA:'STOP',UAG:'STOP',CAU:'His',CAC:'His',CAA:'Gln',CAG:'Gln',
    AAU:'Asn',AAC:'Asn',AAA:'Lys',AAG:'Lys',GAU:'Asp',GAC:'Asp',GAA:'Glu',GAG:'Glu',
    UGU:'Cys',UGC:'Cys',UGA:'STOP',UGG:'Trp',CGU:'Arg',CGC:'Arg',CGA:'Arg',CGG:'Arg',
    AGU:'Ser',AGC:'Ser',AGA:'Arg',AGG:'Arg',GGU:'Gly',GGC:'Gly',GGA:'Gly',GGG:'Gly'
  };

  function getGametes(g) {
    if (g === 'XX') return ['X', 'X'];
    if (g === 'XY') return ['X', 'Y'];
    if (g.length === 2) return [g[0], g[1]];
    if (g.length === 4) {
      const out = [];
      for (const a of [g[0], g[1]]) for (const b of [g[2], g[3]]) out.push(a + b);
      return out;
    }
    return [g];
  }
  function normPair(a, b) {
    if (a === 'X' || a === 'Y' || b === 'X' || b === 'Y') return [a, b].sort().join('');
    if (a.length === 1) return [a, b].sort().join('');
    const p1 = [a[0], b[0]].sort().join('');
    const p2 = [a[1], b[1]].sort().join('');
    return p1 + p2;
  }

  function renderPunnett(container) {
    let preset = 'Aa|Aa';
    const presets = [
      ['AA|aa', 'Lai 1 cặp: AA × aa (F₁)'],
      ['Aa|Aa', 'Lai 1 cặp: Aa × Aa (3:1)'],
      ['Aa|aa', 'Lai phân tích: Aa × aa (1:1)'],
      ['XY|XX', 'Giới tính người: XY × XX'],
      ['AaBb|AaBb', 'Lai 2 cặp: AaBb × AaBb (9:3:3:1)'],
      ['AaBb|aabb', 'Lai phân tích 2 cặp: AaBb × aabb']
    ];
    function draw() {
      const [p1, p2] = preset.split('|');
      const g1 = getGametes(p1), g2 = getGametes(p2);
      const counts = {};
      const rows = g1.map(a => g2.map(b => {
        const kg = normPair(a, b);
        counts[kg] = (counts[kg] || 0) + 1;
        return kg;
      }));
      const total = g1.length * g2.length;
      const summary = Object.entries(counts).map(([k, v]) => `<span class="px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 font-mono font-bold text-emerald-900">${v}/${total} ${k}</span>`).join(' ');

      container.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="flex flex-wrap gap-1.5">
            ${presets.map(([k,l])=>`<button data-pr="${k}" class="lb-pr px-3 py-1.5 rounded-xl font-extrabold ${preset===k?'bg-emerald-600 text-white':'bg-white border text-slate-700'}">${l}</button>`).join('')}
          </div>
          <div class="bg-white rounded-2xl border p-4 overflow-x-auto">
            <div class="font-black text-sm text-slate-900 mb-2">Bảng tổ hợp giao tử Punnett: P: ${p1} × ${p2} (${total} tổ hợp)</div>
            <table class="w-full border-collapse text-center font-mono">
              <thead><tr><th class="border p-2 bg-slate-100">G₁ \\ G₂</th>${g2.map(x=>`<th class="border p-2 bg-blue-50 text-blue-900 font-black">${x}</th>`).join('')}</tr></thead>
              <tbody>${rows.map((r, ri)=>`<tr><th class="border p-2 bg-emerald-50 text-emerald-900 font-black">${g1[ri]}</th>${r.map(c=>`<td class="border p-2 font-bold">${c}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="bg-white rounded-2xl border p-3.5 space-y-2">
            <div class="font-black text-slate-800">📊 Tỉ lệ kiểu gene đời con:</div>
            <div class="flex flex-wrap gap-1.5">${summary}</div>
          </div>
        </div>`;
      container.querySelectorAll('.lb-pr').forEach(b => b.addEventListener('click', () => { preset = b.dataset.pr; draw(); }));
    }
    draw();
  }

  function renderDna(container) {
    // Mạch gốc 3' -> 5' của đoạn đầu gene beta-globin người:
    // Thường:   TAC CAC GTG GAC TGA GGA CTC ATT -> mRNA: AUG-GUG-CAC-CUG-ACU-CCU-GAG-UAA -> Met-Val-His-Leu-Thr-Pro-Glu-STOP
    // Liềm:     TAC CAC GTG GAC TGA GGA CAC ATT -> mRNA: AUG-GUG-CAC-CUG-ACU-CCU-GUG-UAA -> Met-Val-His-Leu-Thr-Pro-Val-STOP
    const SEQ_NORM = 'TACCACGTGGACTGAGGACTCATT';
    const SEQ_SICK = 'TACCACGTGGACTGAGGACACATT';
    let dna = SEQ_NORM;
    let note = 'Mẫu chuẩn chuỗi β-globin bình thường: bộ ba thứ 7 là GAG mã hóa Glutamic acid (Glu).';

    const COMP_DNA = { A:'T', T:'A', G:'C', C:'G' };
    const COMP_RNA = { A:'U', T:'A', G:'C', C:'G' };

    function draw() {
      const clean = dna.toUpperCase().replace(/[^ATGC]/g, '');
      const dna2 = [...clean].map(c => COMP_DNA[c]).join('');
      const mrna = [...clean].map(c => COMP_RNA[c]).join('');
      const codons = [];
      for (let i = 0; i + 2 < mrna.length; i += 3) codons.push(mrna.slice(i, i + 3));
      const aas = [];
      for (const cd of codons) {
        const aa = FULL_CODONS[cd] || '?';
        aas.push(aa);
        if (aa === 'STOP') break;
      }
      const nA = [...clean].filter(c=>c==='A'||c==='T').length;
      const nG = [...clean].filter(c=>c==='G'||c==='C').length;
      const N = clean.length * 2, L = clean.length * 3.4, H = nA * 2 + nG * 3;
      const dnaTriplets = [];
      for (let i = 0; i < clean.length; i += 3) dnaTriplets.push(clean.slice(i, i + 3));
      const dna2Triplets = [];
      for (let i = 0; i < dna2.length; i += 3) dna2Triplets.push(dna2.slice(i, i + 3));

      container.innerHTML = `
        <div class="space-y-3 text-xs">
          <div class="flex flex-wrap gap-1.5">
            <button id="ld-norm" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold">✅ Hồng cầu thường (GAG → Glu)</button>
            <button id="ld-sick" class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold">🩸 Hồng cầu hình liềm (GUG → Val)</button>
            <button id="ld-del" class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold">✂️ Thử Mất 1 nu (Dịch khung)</button>
          </div>
          <div class="bg-white rounded-2xl border p-4 space-y-2.5">
            <label class="block font-bold">Mạch gốc DNA (3' → 5', chỉ nhập A, T, G, C):
              <input id="ld-in" type="text" value="${clean}" class="w-full mt-1 p-2.5 rounded-xl border font-mono text-sm font-black tracking-widest uppercase"/>
            </label>
            <div class="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-950 font-bold">${note}</div>
            <div class="p-3 rounded-xl bg-slate-50 border font-mono space-y-1.5 overflow-x-auto">
              <div><strong class="text-blue-800">Mạch gốc DNA (3'→5'):</strong> ${dnaTriplets.join(' - ')}</div>
              <div><strong class="text-slate-600">Mạch bổ sung (5'→3'):</strong> ${dna2Triplets.join(' - ')}</div>
              <div><strong class="text-emerald-700">Phiên mã mRNA (5'→3'):</strong> ${codons.join(' - ')}</div>
              <div><strong class="text-rose-700">Dịch mã Polypeptide:</strong> ${aas.join(' → ')}</div>
            </div>
            <div class="grid grid-cols-3 gap-2 text-center font-bold">
              <div class="p-2 rounded-xl bg-blue-50 border">Tổng N = <strong>${N} nu</strong></div>
              <div class="p-2 rounded-xl bg-emerald-50 border">Chiều dài L = <strong>${L.toFixed(1)} Å</strong></div>
              <div class="p-2 rounded-xl bg-amber-50 border">Liên kết H = <strong>${H} LK</strong></div>
            </div>
          </div>
        </div>`;
      container.querySelector('#ld-norm').addEventListener('click', () => {
        dna = SEQ_NORM;
        note = 'Mẫu chuẩn chuỗi β-globin bình thường: bộ ba thứ 7 là GAG mã hóa Glutamic acid (Glu).';
        draw();
      });
      container.querySelector('#ld-sick').addEventListener('click', () => {
        dna = SEQ_SICK;
        note = 'Đột biến điểm thay thế 1 cặp T–A thành A–T ở bộ ba thứ 7 (CTC → CAC) đổi codon GAG (Glu) thành GUG (Val), gây bệnh thiếu máu hồng cầu hình liềm!';
        draw();
      });
      container.querySelector('#ld-del').addEventListener('click', () => {
        if (clean.length > 6) {
          dna = clean.slice(0, 4) + clean.slice(5);
          note = 'Đột biến mất 1 nucleotide ở vị trí số 5 làm DỊCH KHUNG đọc mã toàn bộ các bộ ba phía sau!';
          draw();
        }
      });
      container.querySelector('#ld-in').addEventListener('input', e => {
        dna = e.target.value;
        note = 'Đang mô phỏng theo trình tự mạch gốc DNA tùy chỉnh của bạn.';
        draw();
        const el = container.querySelector('#ld-in');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }
    draw();
  }

  if (window.XSCI9 && typeof window.XSCI9.registerLab === 'function') {
    window.XSCI9.registerLab('punnett', { title:'🧬 Mini-Lab Lưới Punnett (Mendel & Giới tính)', sub:'Sinh học', render: renderPunnett });
    window.XSCI9.registerLab('dna', { title:'🧪 Mini-Lab DNA → mRNA → Protein & Đột biến', sub:'Sinh học', render: renderDna });
  }
})();
