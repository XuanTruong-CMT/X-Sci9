/**
 * X-Sci 9 Pro — Mini-Lab Hóa học: Thí nghiệm ảo Dãy hoạt động hóa học kim loại
 * Đường dẫn: js/lab-chem.js
 */
(function () {
  const METALS = ['Na', 'Mg', 'Zn', 'Fe', 'Cu', 'Ag'];
  const SOLS = [
    ['H2O', 'Nước (H₂O + phenolphthalein)'],
    ['HCl', 'Dung dịch HCl loãng'],
    ['CuSO4', 'Dung dịch CuSO₄ (xanh lam)'],
    ['AgNO3', 'Dung dịch AgNO₃ (không màu)']
  ];
  const RANK = { Na:1, Mg:2, Zn:3, Fe:4, H:5, Cu:6, Ag:7 };

  function evalRxn(m, s) {
    if (s === 'H2O') {
      if (m === 'Na') return { ok:true, col:'#fbcfe8', bubbles:true, obs:'Na nóng chảy chạy trên mặt nước, sủi bọt khí H₂ mạnh, dd chuyển màu HỒNG (NaOH).', eq:'2Na + 2H₂O → 2NaOH + H₂↑' };
      return { ok:false, col:'#e0f2fe', bubbles:false, obs:`${m} không phản ứng với nước ở nhiệt độ thường.`, eq:'Không phản ứng' };
    }
    if (s === 'HCl') {
      if (RANK[m] < RANK.H) return { ok:true, col: m==='Fe'?'#dcfce7':'#e0f2fe', bubbles:true, obs:`${m} tan dần, sủi bọt khí không màu H₂${m==='Na'?' cực mạnh (nguy hiểm)':''}${m==='Fe'?', dd có màu xanh lục nhạt (FeCl₂)':''}.`, eq: m==='Na'?'2Na + 2HCl → 2NaCl + H₂↑':`${m} + 2HCl → ${m}Cl₂ + H₂↑` };
      return { ok:false, col:'#e0f2fe', bubbles:false, obs:`${m} đứng sau H nên KHÔNG tác dụng với dung dịch HCl loãng.`, eq:'Không phản ứng' };
    }
    if (s === 'CuSO4') {
      if (m === 'Na') return { ok:true, col:'#93c5fd', bubbles:true, obs:'⚠️ BẪY ĐỀ: Na + H₂O trước tạo H₂↑ và NaOH, sau đó tạo kết tủa xanh lam Cu(OH)₂↓ (KHÔNG tạo Cu đỏ!).', eq:'2Na + 2H₂O → 2NaOH + H₂↑ ; 2NaOH + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄' };
      if (RANK[m] < RANK.Cu) return { ok:true, col:'#bbf7d0', bubbles:false, obs:`Có lớp đồng màu ĐỎ NÂU bám ngoài thanh ${m}, màu xanh lam dung dịch nhạt dần.`, eq:`${m} + CuSO₄ → ${m}SO₄ + Cu↓` };
      return { ok:false, col:'#60a5fa', bubbles:false, obs:`${m} không đẩy được Cu ra khỏi dung dịch CuSO₄.`, eq:'Không phản ứng' };
    }
    if (s === 'AgNO3') {
      if (m === 'Na') return { ok:true, col:'#cbd5e1', bubbles:true, obs:'Na phản ứng mãnh liệt với nước tạo H₂↑ và kết tủa Ag₂O tối màu.', eq:'2Na + 2H₂O → 2NaOH + H₂↑ ; 2NaOH + 2AgNO₃ → Ag₂O↓ + 2NaNO₃ + H₂O' };
      if (RANK[m] < RANK.Ag) return { ok:true, col: m==='Cu'?'#93c5fd':'#e2e8f0', bubbles:false, obs:`Có lớp bạc (Ag) TRẮNG SÁNG bám ngoài thanh ${m}${m==='Cu'?', dung dịch chuyển sang màu XANH LAM Cu(NO₃)₂':''}.`, eq:`${m} + 2AgNO₃ → ${m}(NO₃)₂ + 2Ag↓` };
      return { ok:false, col:'#f1f5f9', bubbles:false, obs:'Ag không phản ứng với dung dịch AgNO₃.', eq:'Không phản ứng' };
    }
  }

  function renderActivity(container) {
    let m = 'Fe', s = 'CuSO4';
    function draw() {
      const r = evalRxn(m, s);
      container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
          <div class="md:col-span-5 bg-white rounded-2xl border p-4 space-y-3">
            <div class="font-black text-sm text-emerald-900">⚗️ Chọn Kim loại &amp; Dung dịch</div>
            <div><div class="font-bold mb-1.5">1. Chọn kim loại thả vào ống nghiệm:</div>
              <div class="grid grid-cols-3 gap-1.5">${METALS.map(x=>`<button data-m="${x}" class="lc-m py-2 rounded-xl font-black border ${m===x?'bg-emerald-600 text-white border-emerald-700':'bg-slate-50 text-slate-700'}">${x}</button>`).join('')}</div>
            </div>
            <div><div class="font-bold mb-1.5">2. Chọn dung dịch thử:</div>
              <div class="space-y-1.5">${SOLS.map(([k,l])=>`<button data-s="${k}" class="lc-s w-full text-left px-3 py-2 rounded-xl font-bold border ${s===k?'bg-blue-600 text-white border-blue-700':'bg-slate-50 text-slate-700'}">${l}</button>`).join('')}</div>
            </div>
          </div>
          <div class="md:col-span-7 bg-white rounded-2xl border p-4 flex flex-col items-center justify-between gap-3">
            <svg viewBox="0 0 260 175" class="w-60 h-auto">
              <rect x="96" y="42" width="68" height="114" rx="30" fill="${r.col}" stroke="#334155" stroke-width="3"/>
              <rect x="96" y="18" width="68" height="42" fill="#ffffff"/>
              <line x1="96" y1="18" x2="96" y2="128" stroke="#334155" stroke-width="3"/><line x1="164" y1="18" x2="164" y2="128" stroke="#334155" stroke-width="3"/>
              <rect x="122" y="48" width="16" height="86" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>
              <text x="130" y="96" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">${m}</text>
              ${r.bubbles ? '<circle cx="112" cy="84" r="4" fill="#fff" stroke="#0284c7"/><circle cx="148" cy="70" r="5" fill="#fff" stroke="#0284c7"/><circle cx="144" cy="108" r="3.5" fill="#fff" stroke="#0284c7"/>' : ''}
            </svg>
            <div class="w-full p-3 rounded-xl ${r.ok?'bg-emerald-50 border-emerald-200 text-emerald-950':'bg-slate-100 border-slate-200 text-slate-700'} border space-y-1">
              <div class="font-black">${r.ok ? '✅ Hiện tượng quan sát:' : '⛔ Không có hiện tượng:'}</div>
              <div>${r.obs}</div>
              <div class="font-mono font-black text-blue-800 pt-1">PTHH: ${r.eq}</div>
            </div>
          </div>
        </div>`;
      container.querySelectorAll('.lc-m').forEach(b => b.addEventListener('click', () => { m = b.dataset.m; draw(); }));
      container.querySelectorAll('.lc-s').forEach(b => b.addEventListener('click', () => { s = b.dataset.s; draw(); }));
    }
    draw();
  }

  if (window.XSCI9 && typeof window.XSCI9.registerLab === 'function') {
    window.XSCI9.registerLab('activity', { title:'🧪 Mini-Lab Dãy hoạt động hóa học', sub:'Hóa học', render: renderActivity });
    window.XSCI9.registerLab('reactivity', { title:'🧪 Mini-Lab Dãy hoạt động hóa học', sub:'Hóa học', render: renderActivity });
  }
})();
