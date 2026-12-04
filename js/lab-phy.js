/**
 * X-Sci 9 Pro — 3 Mini-Lab Vật lí tương tác (Khúc xạ & PXTP, Thấu kính, Mạch điện Ohm)
 * Đường dẫn: js/lab-phy.js
 */
(function () {
  function renderRefraction(container) {
    let iDeg = 40, n1 = 1.5, n2 = 1.0;
    function draw() {
      const iRad = iDeg * Math.PI / 180;
      const sinR = (n1 / n2) * Math.sin(iRad);
      const isTIR = n1 > n2 && sinR >= 1;
      const rDeg = isTIR ? iDeg : Math.asin(Math.min(1, Math.max(-1, sinR))) * 180 / Math.PI;
      const rRad = rDeg * Math.PI / 180;
      const ic = n1 > n2 ? (Math.asin(n2 / n1) * 180 / Math.PI).toFixed(1) + '°' : 'Không xảy ra (n₁ ≤ n₂)';
      const cx = 230, cy = 120, L = 100;
      const x1 = cx - L * Math.sin(iRad), y1 = cy - L * Math.cos(iRad);
      const x2 = isTIR ? cx + L * Math.sin(iRad) : cx + L * Math.sin(rRad);
      const y2 = isTIR ? cy - L * Math.cos(iRad) : cy + L * Math.cos(rRad);

      container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
          <div class="md:col-span-5 bg-white rounded-2xl border p-4 space-y-3">
            <div class="font-black text-sm text-blue-900">🔦 Tham số thí nghiệm</div>
            <label class="block font-bold">Môi trường tới (n₁ = ${n1})
              <select id="lp-n1" class="w-full mt-1 p-2 rounded-xl border">
                <option value="1" ${n1===1?'selected':''}>Không khí (1,00)</option>
                <option value="1.333" ${n1===1.333?'selected':''}>Nước (1,333)</option>
                <option value="1.5" ${n1===1.5?'selected':''}>Thủy tinh (1,50)</option>
                <option value="2.417" ${n1===2.417?'selected':''}>Kim cương (2,417)</option>
              </select>
            </label>
            <label class="block font-bold">Môi trường khúc xạ (n₂ = ${n2})
              <select id="lp-n2" class="w-full mt-1 p-2 rounded-xl border">
                <option value="1" ${n2===1?'selected':''}>Không khí (1,00)</option>
                <option value="1.333" ${n2===1.333?'selected':''}>Nước (1,333)</option>
                <option value="1.5" ${n2===1.5?'selected':''}>Thủy tinh (1,50)</option>
              </select>
            </label>
            <label class="block font-bold">Góc tới i = <span class="text-blue-700">${iDeg}°</span>
              <input id="lp-i" type="range" min="0" max="85" value="${iDeg}" class="w-full mt-1"/>
            </label>
            <div class="p-3 rounded-xl ${isTIR?'bg-rose-50 border-rose-300 text-rose-900':'bg-emerald-50 border-emerald-300 text-emerald-900'} border space-y-1 font-bold">
              <div>Trạng thái: <strong>${isTIR ? '🔥 PHẢN XẠ TOÀN PHẦN!' : '✅ Khúc xạ bình thường'}</strong></div>
              <div>Góc ${isTIR ? 'phản xạ i\'' : 'khúc xạ r'} = <strong>${rDeg.toFixed(1)}°</strong></div>
              <div>Góc tới hạn i_th = <strong>${ic}</strong></div>
            </div>
          </div>
          <div class="md:col-span-7 bg-white rounded-2xl border p-3 flex items-center justify-center">
            <svg viewBox="0 0 460 240" class="w-full h-auto rounded-xl">
              <rect x="0" y="0" width="460" height="120" fill="#e0f2fe"/>
              <rect x="0" y="120" width="460" height="120" fill="#bae6fd"/>
              <line x1="0" y1="120" x2="460" y2="120" stroke="#0284c7" stroke-width="3"/>
              <line x1="230" y1="10" x2="230" y2="230" stroke="#334155" stroke-width="1.5" stroke-dasharray="5,4"/>
              <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="#ef4444" stroke-width="3.5"/>
              <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isTIR?'#ea580c':'#16a34a'}" stroke-width="3.5"/>
              <circle cx="${cx}" cy="${cy}" r="4.5" fill="#0f172a"/>
              <text x="14" y="24" fill="#0369a1" font-size="12" font-weight="800">Môi trường 1 (n₁ = ${n1})</text>
              <text x="14" y="226" fill="#0c4a6e" font-size="12" font-weight="800">Môi trường 2 (n₂ = ${n2})</text>
            </svg>
          </div>
        </div>`;
      container.querySelector('#lp-n1').addEventListener('change', e => { n1 = +e.target.value; draw(); });
      container.querySelector('#lp-n2').addEventListener('change', e => { n2 = +e.target.value; draw(); });
      container.querySelector('#lp-i').addEventListener('input', e => { iDeg = +e.target.value; draw(); });
    }
    draw();
  }

  function renderLens(container) {
    let kind = 'conv', f = 15, d = 25;
    function draw() {
      const fSigned = kind === 'conv' ? f : -f;
      const denom = d - fSigned;
      const atFocus = Math.abs(denom) < 0.01;
      const dPrime = atFocus ? Infinity : (d * fSigned) / denom;
      const isReal = dPrime > 0 && isFinite(dPrime);
      const kMag = atFocus ? Infinity : Math.abs(dPrime / d);
      const desc = atFocus
        ? 'Vật tại tiêu điểm F → Chùm tia ló song song (ảnh ở vô cực)'
        : `${isReal ? 'Ảnh THẬT, ngược chiều' : 'Ảnh ẢO, cùng chiều'}, ${kMag > 1.02 ? 'LỚN HƠN' : kMag < 0.98 ? 'NHỎ HƠN' : 'BẰNG'} vật (|d'| = ${Math.abs(dPrime).toFixed(1)} cm, phóng đại ${kMag.toFixed(2)}×)`;

      const cx = 240, cy = 120, sc = 4.2, objH = 38;
      const ox = Math.max(18, cx - d * sc);
      const ixRaw = atFocus ? Infinity : cx + dPrime * sc;
      const imgHRaw = atFocus ? 0 : objH * kMag;
      const iyRaw = isReal ? cy + imgHRaw : cy - imgHRaw;
      const inView = !atFocus && ixRaw >= 14 && ixRaw <= 466 && iyRaw >= 12 && iyRaw <= 228;
      const fxL = cx - f * sc, fxR = cx + f * sc;
      const leftX = 12, rightX = 468;

      const slopeCenter = objH / (cx - ox);
      const ray2EndY = cy + slopeCenter * (rightX - cx);
      const slope1 = kind === 'conv'
        ? (objH / (fxR - cx))
        : (-objH / (cx - fxL));
      const ray1EndY = (cy - objH) + slope1 * (rightX - cx);

      const lensArrows = kind === 'conv'
        ? `<polyline points="${cx-9},30 ${cx},18 ${cx+9},30" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
           <polyline points="${cx-9},210 ${cx},222 ${cx+9},210" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<polyline points="${cx-9},16 ${cx},28 ${cx+9},16" fill="none" stroke="#7c3aed" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
           <polyline points="${cx-9},224 ${cx},212 ${cx+9},224" fill="none" stroke="#7c3aed" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;

      let raysHtml = '';
      raysHtml += `<line x1="${ox.toFixed(1)}" y1="${cy-objH}" x2="${cx}" y2="${cy-objH}" stroke="#ef4444" stroke-width="2"/>`;
      raysHtml += `<line x1="${cx}" y1="${cy-objH}" x2="${rightX}" y2="${ray1EndY.toFixed(1)}" stroke="#ef4444" stroke-width="2"/>`;
      raysHtml += `<line x1="${ox.toFixed(1)}" y1="${cy-objH}" x2="${rightX}" y2="${ray2EndY.toFixed(1)}" stroke="#f59e0b" stroke-width="2"/>`;

      if (!atFocus && !isReal) {
        if (kind === 'conv') {
          const tx = inView ? ixRaw : leftX;
          const r1BackY = (cy - objH) + slope1 * (tx - cx);
          const r2BackY = cy + slopeCenter * (tx - cx);
          raysHtml += `<line x1="${cx}" y1="${cy-objH}" x2="${tx.toFixed(1)}" y2="${r1BackY.toFixed(1)}" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4,3"/>`;
          raysHtml += `<line x1="${ox.toFixed(1)}" y1="${cy-objH}" x2="${tx.toFixed(1)}" y2="${r2BackY.toFixed(1)}" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4,3"/>`;
        } else {
          raysHtml += `<line x1="${cx}" y1="${cy-objH}" x2="${fxL.toFixed(1)}" y2="${cy}" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4,3"/>`;
        }
      }

      let imgHtml = '';
      if (!atFocus && inView) {
        imgHtml = `
          <line x1="${ixRaw.toFixed(1)}" y1="${cy}" x2="${ixRaw.toFixed(1)}" y2="${iyRaw.toFixed(1)}" stroke="#dc2626" stroke-width="4" stroke-dasharray="${isReal?'':'5,3'}"/>
          <text x="${ixRaw.toFixed(1)}" y="${isReal?cy-6:cy+15}" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="800">A'</text>
          <text x="${ixRaw.toFixed(1)}" y="${isReal?(iyRaw+13).toFixed(1):(iyRaw-6).toFixed(1)}" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="900">B'</text>`;
      } else if (!atFocus && !inView) {
        const msg = isReal
          ? `Ảnh thật ở rất xa bên phải (d' = ${dPrime.toFixed(1)} cm)`
          : `← Ảnh ảo ở rất xa ngoài khung (|d'| = ${Math.abs(dPrime).toFixed(1)} cm)`;
        imgHtml = `<rect x="14" y="10" width="250" height="22" rx="6" fill="#fef2f2" stroke="#fca5a5"/><text x="22" y="25" fill="#991b1b" font-size="10.5" font-weight="800">${msg}</text>`;
      }

      container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
          <div class="md:col-span-4 bg-white rounded-2xl border p-4 space-y-3">
            <div class="font-black text-sm text-indigo-900">🔍 Điều chỉnh Thấu kính</div>
            <div class="grid grid-cols-2 gap-1.5">
              <button id="ll-conv" class="py-2 rounded-xl font-extrabold ${kind==='conv'?'bg-blue-600 text-white':'bg-slate-100 text-slate-700'}">Hội tụ (TKHT)</button>
              <button id="ll-div" class="py-2 rounded-xl font-extrabold ${kind==='div'?'bg-violet-600 text-white':'bg-slate-100 text-slate-700'}">Phân kì (TKPK)</button>
            </div>
            <label class="block font-bold">Tiêu cự f = ${f} cm <input id="ll-f" type="range" min="8" max="25" value="${f}" class="w-full mt-1"/></label>
            <label class="block font-bold">Khoảng cách vật d = ${d} cm <input id="ll-d" type="range" min="5" max="48" value="${d}" class="w-full mt-1"/></label>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 font-bold text-indigo-950">${desc}</div>
          </div>
          <div class="md:col-span-8 bg-white rounded-2xl border p-3">
            <svg viewBox="0 0 480 240" class="w-full h-auto rounded-xl bg-slate-50" style="overflow:hidden">
              <line x1="10" y1="${cy}" x2="470" y2="${cy}" stroke="#475569" stroke-width="1.5" stroke-dasharray="5,3"/>
              <line x1="${cx}" y1="20" x2="${cx}" y2="220" stroke="${kind==='conv'?'#2563eb':'#7c3aed'}" stroke-width="3.6"/>
              ${lensArrows}
              <text x="${cx+8}" y="${cy+15}" fill="#1e3a8a" font-size="11" font-weight="900">O</text>
              <circle cx="${fxL.toFixed(1)}" cy="${cy}" r="3.5" fill="#1e3a8a"/><text x="${fxL.toFixed(1)}" y="${cy+16}" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">F</text>
              <circle cx="${fxR.toFixed(1)}" cy="${cy}" r="3.5" fill="#1e3a8a"/><text x="${fxR.toFixed(1)}" y="${cy+16}" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">F'</text>
              <line x1="${ox.toFixed(1)}" y1="${cy}" x2="${ox.toFixed(1)}" y2="${cy-objH}" stroke="#059669" stroke-width="4"/>
              <text x="${ox.toFixed(1)}" y="${cy+15}" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="800">A</text>
              <text x="${ox.toFixed(1)}" y="${cy-objH-6}" text-anchor="middle" fill="#065f46" font-size="11" font-weight="900">B</text>
              ${raysHtml}
              ${imgHtml}
            </svg>
          </div>
        </div>`;
      container.querySelector('#ll-conv').addEventListener('click', () => { kind = 'conv'; draw(); });
      container.querySelector('#ll-div').addEventListener('click', () => { kind = 'div'; draw(); });
      container.querySelector('#ll-f').addEventListener('input', e => { f = +e.target.value; draw(); });
      container.querySelector('#ll-d').addEventListener('input', e => { d = +e.target.value; draw(); });
    }
    draw();
  }

  function renderOhm(container) {
    let mode = 'series', U = 12, R1 = 6, R2 = 12;
    function draw() {
      const Rtd = mode === 'series' ? (R1 + R2) : (R1 * R2) / (R1 + R2);
      const I = U / Rtd;
      const I1 = mode === 'series' ? I : U / R1;
      const I2 = mode === 'series' ? I : U / R2;
      const U1 = I1 * R1, U2 = I2 * R2;
      const P = U * I;
      container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
          <div class="md:col-span-5 bg-white rounded-2xl border p-4 space-y-3">
            <div class="font-black text-sm text-amber-900">⚡ Tham số Mạch điện Ohm</div>
            <div class="grid grid-cols-2 gap-1.5">
              <button id="lo-s" class="py-2 rounded-xl font-extrabold ${mode==='series'?'bg-blue-600 text-white':'bg-slate-100 text-slate-700'}">Mắc Nối tiếp</button>
              <button id="lo-p" class="py-2 rounded-xl font-extrabold ${mode==='parallel'?'bg-teal-600 text-white':'bg-slate-100 text-slate-700'}">Mắc Song song</button>
            </div>
            <label class="block font-bold">Nguồn U = ${U} V <input id="lo-u" type="range" min="3" max="36" value="${U}" class="w-full mt-1"/></label>
            <label class="block font-bold">Điện trở R₁ = ${R1} Ω <input id="lo-r1" type="range" min="2" max="40" value="${R1}" class="w-full mt-1"/></label>
            <label class="block font-bold">Điện trở R₂ = ${R2} Ω <input id="lo-r2" type="range" min="2" max="40" value="${R2}" class="w-full mt-1"/></label>
          </div>
          <div class="md:col-span-7 bg-white rounded-2xl border p-4 space-y-3">
            <div class="grid grid-cols-3 gap-2 text-center">
              <div class="p-3 rounded-xl bg-blue-50 border border-blue-200"><div class="text-[10px] font-bold text-slate-500">Rtđ</div><div class="text-lg font-black text-blue-900">${Rtd.toFixed(2)} Ω</div></div>
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[10px] font-bold text-slate-500">I mạch chính</div><div class="text-lg font-black text-emerald-900">${I.toFixed(2)} A</div></div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-[10px] font-bold text-slate-500">Công suất P</div><div class="text-lg font-black text-amber-900">${P.toFixed(2)} W</div></div>
            </div>
            <div class="grid grid-cols-2 gap-2 font-bold">
              <div class="p-3 rounded-xl bg-slate-50 border">Nhánh R₁ (${R1} Ω): U₁ = ${U1.toFixed(2)} V • I₁ = ${I1.toFixed(2)} A • P₁ = ${(U1*I1).toFixed(2)} W</div>
              <div class="p-3 rounded-xl bg-slate-50 border">Nhánh R₂ (${R2} Ω): U₂ = ${U2.toFixed(2)} V • I₂ = ${I2.toFixed(2)} A • P₂ = ${(U2*I2).toFixed(2)} W</div>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-900 text-sky-300 font-mono text-[11px] text-center">
              ${mode==='series' ? `Rtđ = ${R1} + ${R2} = ${Rtd.toFixed(2)} Ω | I = I₁ = I₂ = ${I.toFixed(2)} A` : `1/Rtđ = 1/${R1} + 1/${R2} ⇒ Rtđ = ${Rtd.toFixed(2)} Ω | U = U₁ = U₂ = ${U} V`}
            </div>
          </div>
        </div>`;
      container.querySelector('#lo-s').addEventListener('click', () => { mode = 'series'; draw(); });
      container.querySelector('#lo-p').addEventListener('click', () => { mode = 'parallel'; draw(); });
      container.querySelector('#lo-u').addEventListener('input', e => { U = +e.target.value; draw(); });
      container.querySelector('#lo-r1').addEventListener('input', e => { R1 = +e.target.value; draw(); });
      container.querySelector('#lo-r2').addEventListener('input', e => { R2 = +e.target.value; draw(); });
    }
    draw();
  }

  if (window.XSCI9 && typeof window.XSCI9.registerLab === 'function') {
    window.XSCI9.registerLab('refraction', { title:'🔦 Mini-Lab Khúc xạ & PXTP', sub:'Vật lí', render: renderRefraction });
    window.XSCI9.registerLab('lens', { title:'🔍 Mini-Lab Thấu kính & Kính lúp', sub:'Vật lí', render: renderLens });
    window.XSCI9.registerLab('ohm', { title:'⚡ Mini-Lab Mạch điện Định luật Ohm', sub:'Vật lí', render: renderOhm });
  }
})();
