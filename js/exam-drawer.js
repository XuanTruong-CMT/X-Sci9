/**
 * X-Sci 9 Pro — Nhóm 3, Chặng 3A: Drawer Bài tập 4 Dạng chuẩn CV 7991 + Bộ sinh biến thể số liệu
 * Đường dẫn: js/exam-drawer.js
 * Hỗ trợ: (I) Trắc nghiệm nhiều lựa chọn (trộn đáp án) | (II) Đúng/Sai lũy tiến CV 7991 |
 *         (III) Trả lời ngắn linh hoạt dấu phẩy/chấm | (IV) Tự luận có hướng dẫn chấm |
 *         Kho câu làm sai (LocalStorage) & Bộ sinh biến thể số liệu chống học vẹt.
 */
(function () {
  const LS_WRONG = 'xsci9_wrong_bank_v1';
  const LS_PROG  = 'xsci9_lesson_prog_v1';

  const U = () => (window.XSCI9 && window.XSCI9.utils) || window.XSCI9 || {};
  const esc = s => (U().esc ? U().esc(s) : String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'));
  const normVi = s => (U().normVi ? U().normVi(s) : String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().trim());
  const loadJ = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } };
  const saveJ = (k, d) => { try { localStorage.setItem(k, JSON.stringify(d)); } catch (e) {} };
  const toast = m => (U().showToast ? U().showToast(m) : null);
  const renderMath = el => (U().renderMath ? U().renderMath(el) : null);

  // =========================================================================
  // 1. BỘ CHẤM ĐIỂM CHUẨN CV 7991 & KHO CÂU LÀM SAI (DÙNG CHUNG CHO 3B & 3C)
  // =========================================================================
  function scoreTF(correctCount) {
    // Quy tắc chấm lũy tiến CV 7991: 1 ý=0,1 | 2 ý=0,25 | 3 ý=0,5 | 4 ý=1,0
    return [0, 0.1, 0.25, 0.5, 1.0][Math.max(0, Math.min(4, correctCount))] || 0;
  }

  function normShortToken(raw) {
    return String(raw == null ? '' : raw)
      .trim().replace(/\s+/g, '').replace(/,/g, '.').replace(/−/g, '-').toLowerCase();
  }

  function gradeShort(userRaw, expected, tol = 0.02) {
    const u = normShortToken(userRaw);
    if (!u) return false;
    const list = Array.isArray(expected) ? expected : [expected];
    const uNum = Number(u.replace(/[^0-9eE.+-]/g, ''));
    const uIsNum = u !== '' && /^[+-]?\d+(\.\d+)?(e[+-]?\d+)?$/.test(u);
    for (const item of list) {
      const e = normShortToken(item);
      if (u === e) return true;
      const eIsNum = /^[+-]?\d+(\.\d+)?(e[+-]?\d+)?$/.test(e);
      if (uIsNum && eIsNum && Math.abs(uNum - Number(e)) <= Math.max(tol, Math.abs(Number(e)) * 0.005)) {
        return true;
      }
      if (normVi(userRaw).replace(/\s+/g, '') === normVi(item).replace(/\s+/g, '')) return true;
    }
    return false;
  }

  function getWrongBank() { return loadJ(LS_WRONG, []); }
  function saveWrongBank(arr) { saveJ(LS_WRONG, arr); }
  function addWrongQuestion(qObj, lessonId) {
    if (!qObj || !qObj.id) return;
    const bank = getWrongBank();
    const idx = bank.findIndex(x => x.id === qObj.id);
    const entry = { ...qObj, lessonId: qObj.lessonId || lessonId, savedAt: Date.now() };
    if (idx >= 0) bank[idx] = entry; else bank.unshift(entry);
    saveWrongBank(bank.slice(0, 200));
  }
  function removeWrongQuestion(qId) {
    saveWrongBank(getWrongBank().filter(x => x.id !== qId));
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function cloneAndShuffleMC(q) {
    if (q.type === 'mc' && Array.isArray(q.opts)) {
      const tagged = q.opts.map((txt, idx) => ({ txt, ok: idx === q.ans }));
      const sh = shuffleArr(tagged);
      return { ...q, opts: sh.map(x => x.txt), ans: sh.findIndex(x => x.ok) };
    }
    if (q.type === 'tf' && Array.isArray(q.stmts)) {
      return { ...q, stmts: shuffleArr(q.stmts.map(s => ({ ...s }))) };
    }
    return { ...q };
  }

  // =========================================================================
  // 2. BỘ SINH BIẾN THỂ SỐ LIỆU TỰ ĐỘNG (PROCEDURAL VARIANT GENERATOR)
  // =========================================================================
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const fmtVi = (n, d = 2) => Number(n.toFixed(d)).toString().replace('.', ',');

  function generateProceduralForLesson(lid) {
    const out = [];
    const uid = tag => `var_${lid}_${tag}_${Math.floor(Math.random() * 9000 + 1000)}`;

    if (lid === 'b02' || lid === 'b03') {
      const m = pick([2, 4, 5, 8, 10]), v = pick([4, 6, 8, 10]), h = pick([5, 8, 10, 15]);
      const wd = 0.5 * m * v * v, wt = 10 * m * h;
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'TH', unit: 'J', isVariant: true,
        q: `[Biến thể số liệu] Một vật khối lượng $m = ${m}\\text{ kg}$ chuyển động với tốc độ $v = ${v}\\text{ m/s}$. Tính động năng của vật (theo Jun).`,
        ans: String(wd),
        exp: `$W_đ = \\frac{1}{2}mv^2 = \\frac{1}{2} \\cdot ${m} \\cdot ${v}^2 = ${wd}\\text{ J}$.`
      });
      out.push({
        id: uid('sa2'), lessonId: lid, type: 'sa', lvl: 'TH', unit: 'J', isVariant: true,
        q: `[Biến thể số liệu] Vật nặng $m = ${m}\\text{ kg}$ ($P = 10m$) ở độ cao $h = ${h}\\text{ m}$ so với mặt đất. Tính thế năng trọng trường của vật (theo J).`,
        ans: String(wt),
        exp: `$W_t = P \\cdot h = 10m \\cdot h = 10 \\cdot ${m} \\cdot ${h} = ${wt}\\text{ J}$.`
      });
    } else if (lid === 'b04') {
      const F = pick([20, 40, 50, 80, 120]), s = pick([5, 10, 15, 20]), t = pick([4, 5, 8, 10]);
      const A = F * s, P = A / t;
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'TH', unit: 'W', isVariant: true,
        q: `[Biến thể số liệu] Một lực kéo $F = ${F}\\text{ N}$ làm vật dịch chuyển quãng đường $s = ${s}\\text{ m}$ theo phương của lực trong $t = ${t}\\text{ s}$. Tính công suất thực hiện (theo W).`,
        ans: fmtVi(P, 2),
        exp: `Công $A = F \\cdot s = ${F} \\cdot ${s} = ${A}\\text{ J}$. Công suất $\\mathcal{P} = \\frac{A}{t} = \\frac{${A}}{${t}} = ${fmtVi(P, 2)}\\text{ W}$.`
      });
    } else if (lid === 'b05' || lid === 'b06') {
      const n1 = pick([1.33, 1.5, 1.6]), n2 = 1.0;
      const ic = Math.asin(n2 / n1) * 180 / Math.PI;
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'VD', unit: 'độ', tol: 0.2, isVariant: true,
        q: `[Biến thể số liệu] Ánh sáng truyền từ môi trường chiết suất $n_1 = ${fmtVi(n1, 2)}$ ra không khí ($n_2 = 1$). Tính góc tới hạn phản xạ toàn phần $i_{th}$ (làm tròn 1 chữ số thập phân, đơn vị độ).`,
        ans: fmtVi(ic, 1),
        exp: `$\\sin i_{th} = \\frac{n_2}{n_1} = \\frac{1}{${fmtVi(n1, 2)}} \\Rightarrow i_{th} \\approx ${fmtVi(ic, 1)}^\\circ$.`
      });
    } else if (lid === 'b08' || lid === 'b09' || lid === 'b10') {
      const f = pick([5, 10, 12.5, 20]);
      const G = 25 / f;
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'TH', unit: 'lần', isVariant: true,
        q: `[Biến thể số liệu] Một kính lúp có tiêu cự $f = ${fmtVi(f, 1)}\\text{ cm}$. Tính số bội giác $G$ của kính lúp này.`,
        ans: fmtVi(G, 2),
        exp: `$G = \\frac{25}{f\\text{ (cm)}} = \\frac{25}{${fmtVi(f, 1)}} = ${fmtVi(G, 2)}$.`
      });
    } else if (lid === 'b11' || lid === 'b12' || lid === 'b13') {
      const U = pick([6, 12, 18, 24]), R1 = pick([4, 6, 8, 10]), R2 = pick([4, 6, 12, 20]);
      const Rnt = R1 + R2, Int = U / Rnt;
      const l = pick([50, 100, 200]), Smm = pick([0.5, 1, 2]);
      const Rwire = 1.7e-8 * l / (Smm * 1e-6);
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'TH', unit: 'A', isVariant: true,
        q: `[Biến thể số liệu] Mắc nối tiếp $R_1 = ${R1}\\ \\Omega$ và $R_2 = ${R2}\\ \\Omega$ vào nguồn $U = ${U}\\text{ V}$. Tính cường độ dòng điện qua mạch (A, làm tròn 2 chữ số thập phân).`,
        ans: fmtVi(Int, 2),
        exp: `$R_{tđ} = ${R1} + ${R2} = ${Rnt}\\ \\Omega \\Rightarrow I = \\frac{U}{R_{tđ}} = \\frac{${U}}{${Rnt}} \\approx ${fmtVi(Int, 2)}\\text{ A}$.`
      });
      out.push({
        id: uid('sa2'), lessonId: lid, type: 'sa', lvl: 'VD', unit: 'Ω', isVariant: true,
        q: `[Biến thể bẫy mm²] Dây đồng ($\\rho = 1,7\\cdot 10^{-8}\\ \\Omega\\text{m}$) dài $l = ${l}\\text{ m}$, tiết diện $S = ${fmtVi(Smm, 1)}\\text{ mm}^2$. Tính điện trở dây dẫn (theo $\\Omega$).`,
        ans: fmtVi(Rwire, 2),
        exp: `Đổi $S = ${fmtVi(Smm, 1)}\\text{ mm}^2 = ${fmtVi(Smm, 1)}\\cdot 10^{-6}\\text{ m}^2$. $R = \\rho\\frac{l}{S} = ${fmtVi(Rwire, 2)}\\ \\Omega$.`
      });
    } else if (lid === 'b18' || lid === 'b19' || lid === 'b20') {
      const mFe = pick([2.8, 5.6, 8.4, 11.2]);
      const nFe = mFe / 56, VH2 = nFe * 24.79;
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'VD', unit: 'L', tol: 0.05, isVariant: true,
        q: `[Biến thể đkc 24,79] Cho $${fmtVi(mFe, 1)}\\text{ g}$ bột sắt (Fe = 56) tác dụng hoàn toàn với dung dịch HCl dư. Tính thể tích khí $\\ce{H2}$ thu được ở đkc ($25^\\circ\\text{C}, 1\\text{ bar}$, làm tròn 2 chữ số thập phân, đơn vị L).`,
        ans: fmtVi(VH2, 2),
        exp: `$n_{\\ce{Fe}} = \\frac{${fmtVi(mFe, 1)}}{56} = ${fmtVi(nFe, 2)}\\text{ mol}$. PTHH: $\\ce{Fe + 2HCl -> FeCl2 + H2}$. $V_{\\ce{H2}} = ${fmtVi(nFe, 2)} \\times 24,79 \\approx ${fmtVi(VH2, 2)}\\text{ L}$.`
      });
    } else if (lid === 'b26' || lid === 'b27') {
      const Vdd = pick([200, 250, 500]), deg = pick([20, 30, 40, 45]);
      const Vc = Vdd * deg / 100;
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'TH', unit: 'mL', isVariant: true,
        q: `[Biến thể độ cồn] Trong $${Vdd}\\text{ mL}$ dung dịch ethylic alcohol $${deg}^\\circ$ có chứa bao nhiêu mL ethylic alcohol nguyên chất?`,
        ans: fmtVi(Vc, 1),
        exp: `$V_{\\text{cồn}} = \\frac{V_{dd} \\times \\text{Độ cồn}}{100} = \\frac{${Vdd} \\times ${deg}}{100} = ${fmtVi(Vc, 1)}\\text{ mL}$.`
      });
    } else if (lid === 'b29' || lid === 'b30') {
      const mGlu = pick([9, 18, 36, 45]);
      const nGlu = mGlu / 180, mAg = nGlu * 2 * 108;
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'VD', unit: 'g', isVariant: true,
        q: `[Biến thể tráng bạc] Cho $${mGlu}\\text{ g}$ glucose ($\\ce{C6H12O6}$, M = 180) tham gia phản ứng tráng bạc hoàn toàn với $\\ce{AgNO3/NH3}$ dư. Tính khối lượng Ag (M = 108) thu được (g).`,
        ans: fmtVi(mAg, 1),
        exp: `$n_{\\text{glu}} = \\frac{${mGlu}}{180} = ${fmtVi(nGlu, 2)}\\text{ mol} \\Rightarrow n_{\\ce{Ag}} = 2n_{\\text{glu}} = ${fmtVi(2*nGlu, 2)}\\text{ mol} \\Rightarrow m_{\\ce{Ag}} = ${fmtVi(mAg, 1)}\\text{ g}$.`
      });
    } else if (lid === 'b38' || lid === 'b39' || lid === 'b40') {
      const N = pick([1200, 1800, 2400, 3000]), pctA = pick([20, 25, 30]);
      const A = N * pctA / 100, G = N / 2 - A, L = (N / 2) * 3.4, H = 2 * A + 3 * G;
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'VD', unit: 'Å', isVariant: true,
        q: `[Biến thể DNA] Một đoạn phân tử DNA có tổng $N = ${N}$ nucleotide. Tính chiều dài $L$ của đoạn DNA đó (theo $\\text{\\AA}$).`,
        ans: String(Math.round(L)),
        exp: `$L = \\frac{N}{2} \\times 3,4 = ${N/2} \\times 3,4 = ${Math.round(L)}\\text{ \\AA}$.`
      });
      out.push({
        id: uid('sa2'), lessonId: lid, type: 'sa', lvl: 'VD', unit: 'LK', isVariant: true,
        q: `[Biến thể NTBS] Đoạn DNA có $N = ${N}$ nucleotide, trong đó loại A chiếm $${pctA}\\%$. Tính tổng số liên kết hydrogen ($H$) của đoạn DNA này.`,
        ans: String(Math.round(H)),
        exp: `$A = T = ${A}$, $G = C = \\frac{N}{2} - A = ${G}$. $H = 2A + 3G = ${Math.round(H)}$ liên kết.`
      });
    } else if (lid === 'b42' || lid === 'b43') {
      const n2 = pick([8, 14, 24, 46]), k = pick([2, 3, 4]);
      const cells = Math.pow(2, k);
      out.push({
        id: uid('sa1'), lessonId: lid, type: 'sa', lvl: 'TH', unit: 'TB', isVariant: true,
        q: `[Biến thể Nguyên phân] Một tế bào sinh dưỡng ($2n = ${n2}$) nguyên phân liên tiếp $${k}$ lần. Hỏi tạo ra bao nhiêu tế bào con?`,
        ans: String(cells),
        exp: `Số tế bào con sau $k$ lần nguyên phân là $2^k = 2^{${k}} = ${cells}$ tế bào (mỗi tế bào vẫn có bộ NST $2n = ${n2}$).`
      });
    }
    return out;
  }

  // Fallback tạo bộ luyện tập tức thì (4 dạng) từ Mindmap + Bẫy + Biến thể khi chưa nạp gói Chặng 5
  function buildFallbackPack(lid) {
    const ls = window.XSCI9.getLesson ? window.XSCI9.getLesson(lid) : window.XSCI9.ALL_LESSONS.find(x => x.id === lid);
    if (!ls) return [];
    const list = [];
    const others = (window.XSCI9.ALL_LESSONS || []).filter(x => x.subId === ls.subId && x.id !== lid);
    const leaves = [];
    (ls.branches || []).forEach(br => (br[1] || []).forEach(lf => {
      const txt = typeof lf === 'object' ? (lf.text || lf.t || lf.html || '') : String(lf).replace(/\{\{svg:[^}]+\}\}/g, '').trim();
      if (txt) leaves.push({ branch: br[0], txt });
    }));

    // Phần I: Trắc nghiệm từ nhánh Mindmap
    leaves.slice(0, 4).forEach((lf, idx) => {
      const dist = shuffleArr(others).slice(0, 3).map(o => {
        const b = o.branches && o.branches[0] && o.branches[0][1] && o.branches[0][1][0];
        return typeof b === 'object' ? (b.text || b.t || o.goal) : (b || o.goal);
      });
      list.push(cloneAndShuffleMC({
        id: `fb_${lid}_mc${idx+1}`, lessonId: lid, type: 'mc', lvl: idx < 2 ? 'NB' : 'TH',
        q: `Trong <strong>${esc(ls.title)}</strong>, nội dung nào sau đây đúng với mục <em>${esc(lf.branch)}</em>?`,
        opts: [lf.txt, ...dist], ans: 0,
        exp: `Theo sơ đồ tư duy ${ls.title} — mục "${lf.branch}": ${lf.txt}`
      }));
    });

    // Phần II: 1 câu Đúng/Sai 4 ý (chuẩn CV 7991)
    const traps = (window.XSCI9.TRAPS_DATA || []).filter(t => t.sub === ls.subId);
    const tr = traps[0];
    list.push({
      id: `fb_${lid}_tf1`, lessonId: lid, type: 'tf', lvl: 'TH',
      q: `Xét các nhận định sau liên quan đến kiến thức trọng tâm <strong>${esc(ls.title)}</strong> và phân môn ${esc(ls.subShort)}:`,
      stmts: [
        { t: `Mục tiêu trọng tâm của bài là: ${ls.goal}`, a: true },
        { t: leaves[0] ? leaves[0].txt : `Nội dung thuộc ${ls.chName}.`, a: true },
        { t: tr ? `Lỗi nhận định: ${tr.wrong}` : 'Không cần quy đổi đơn vị chuẩn SI khi tính toán.', a: false },
        { t: tr ? `Bản chất chuẩn SGK: ${tr.right}` : 'Cần đối chiếu điều kiện phản ứng/áp dụng công thức theo SGK KHTN 9 KNTT.', a: true }
      ],
      exp: `Ý (a), (b), (d) đúng theo SGK KHTN 9 KNTT; ý (c) là lỗi bẫy đề thường gặp.`
    });

    // Phần III: Biến thể số liệu tính toán + 1 câu trả lời ngắn kiến thức
    const vars = generateProceduralForLesson(lid);
    vars.forEach(v => list.push(v));
    if (!vars.length) {
      list.push({
        id: `fb_${lid}_sa1`, lessonId: lid, type: 'sa', lvl: 'NB',
        q: `Bài học <strong>${esc(ls.title)}</strong> có bao nhiêu nhánh kiến thức chính trong sơ đồ tư duy hiện tại? (Nhập số nguyên)`,
        ans: String((ls.branches || []).length),
        exp: `Sơ đồ tư duy hiện tại của ${ls.title} gồm ${(ls.branches || []).length} nhánh chính.`
      });
    }

    // Phần IV: 1 câu Tự luận có thang điểm hướng dẫn chấm
    list.push({
      id: `fb_${lid}_es1`, lessonId: lid, type: 'essay', lvl: 'VD', maxPts: 1.0,
      q: `Trình bày tóm tắt nội dung cốt lõi của <strong>${esc(ls.title)}</strong> và nêu 01 ứng dụng hoặc lưu ý tránh sai lầm khi làm bài kiểm tra.`,
      rubric: [
        { step: `Nêu đúng trọng tâm kiến thức: ${leaves[0] ? leaves[0].txt : ls.goal}`, pts: 0.5 },
        { step: `Trình bày được nội dung mở rộng / công thức / ví dụ: ${leaves[1] ? leaves[1].txt : ls.goal}`, pts: 0.25 },
        { step: `Liên hệ thực tiễn hoặc chỉ rõ lưu ý tránh nhầm lẫn đơn vị/điều kiện chuẩn SGK.`, pts: 0.25 }
      ]
    });
    return list;
  }

  // =========================================================================
  // 3. GIAO DIỆN DRAWER BÀI TẬP 4 DẠNG (CHẤM ĐIỂM, ĐỔI SỐ LIỆU, LƯU CÂU SAI)
  // =========================================================================
  async function loadPackForLesson(lid) {
    if (window.XSCI9 && typeof window.XSCI9.loadQuestionsForLesson === 'function') {
      const arr = await window.XSCI9.loadQuestionsForLesson(lid);
      if (Array.isArray(arr) && arr.length) return { items: arr, isStatic: true };
    } else if (window.XSCI9 && window.XSCI9.QUESTIONS && Array.isArray(window.XSCI9.QUESTIONS[lid]) && window.XSCI9.QUESTIONS[lid].length) {
      return { items: window.XSCI9.QUESTIONS[lid], isStatic: true };
    }
    return { items: buildFallbackPack(lid), isStatic: false };
  }

  async function openDrawerUI(container, lessonId, titleEl, subEl) {
    const ls = window.XSCI9.getLesson ? window.XSCI9.getLesson(lessonId) : window.XSCI9.ALL_LESSONS.find(x => x.id === lessonId);
    if (!ls || !container) return;
    if (titleEl) titleEl.textContent = `📝 Bài tập: ${ls.title}`;
    if (subEl) subEl.textContent = `${ls.subShort} • ${ls.chShort} • 4 Dạng chuẩn CV 7991`;

    container.innerHTML = `<div class="p-8 text-center text-xs font-bold text-slate-500">⏳ Đang tải ngân hàng câu hỏi ${esc(ls.title)}...</div>`;
    const loaded = await loadPackForLesson(lessonId);

    const state = {
      lid: lessonId,
      isStatic: loaded.isStatic,
      baseItems: loaded.items,
      items: [],
      tab: 'all',
      answers: {},    // mc: number | tf: {0:bool,...} | sa: string | essay: {text, selfPts}
      submitted: false,
      result: null
    };

    function prepareDeck(withNewVariants) {
      let raw = state.isStatic ? state.baseItems.map(cloneAndShuffleMC) : buildFallbackPack(lessonId);
      if (withNewVariants && state.isStatic) {
        // Bổ sung 1–2 câu biến thể số liệu mới vào phần Trả lời ngắn để chống học vẹt
        const extras = generateProceduralForLesson(lessonId);
        if (extras.length) raw = [...raw, ...extras];
      }
      state.items = raw;
      state.answers = {};
      state.submitted = false;
      state.result = null;
    }
    prepareDeck(false);

    function computeScore() {
      let earned = 0, maxPts = 0, wrongCnt = 0;
      const detail = {};
      state.items.forEach(q => {
        if (q.type === 'mc') {
          maxPts += 0.25;
          const ok = state.answers[q.id] === q.ans;
          if (ok) earned += 0.25; else { wrongCnt++; addWrongQuestion(q, state.lid); }
          detail[q.id] = { ok, pts: ok ? 0.25 : 0, max: 0.25 };
        } else if (q.type === 'tf') {
          maxPts += 1.0;
          const ua = state.answers[q.id] || {};
          let rightSub = 0;
          (q.stmts || []).forEach((st, i) => { if (ua[i] === st.a) rightSub++; });
          const p = scoreTF(rightSub);
          earned += p;
          const ok = rightSub === 4;
          if (!ok) { wrongCnt++; addWrongQuestion(q, state.lid); }
          detail[q.id] = { ok, rightSub, pts: p, max: 1.0 };
        } else if (q.type === 'sa') {
          maxPts += 0.5;
          const ok = gradeShort(state.answers[q.id], q.ans, q.tol || 0.02);
          if (ok) earned += 0.5; else { wrongCnt++; addWrongQuestion(q, state.lid); }
          detail[q.id] = { ok, pts: ok ? 0.5 : 0, max: 0.5 };
        } else if (q.type === 'essay') {
          const m = q.maxPts || 1.0;
          maxPts += m;
          const selfPts = Number((state.answers[q.id] && state.answers[q.id].selfPts) || 0);
          earned += Math.min(m, Math.max(0, selfPts));
          detail[q.id] = { ok: selfPts >= m * 0.75, pts: selfPts, max: m };
        }
      });
      const score10 = maxPts > 0 ? +(earned / maxPts * 10).toFixed(2) : 0;
      const prog = loadJ(LS_PROG, {});
      prog[state.lid] = { best10: Math.max(score10, (prog[state.lid] && prog[state.lid].best10) || 0), lastAt: Date.now() };
      saveJ(LS_PROG, prog);
      return { earned: +earned.toFixed(2), maxPts: +maxPts.toFixed(2), score10, wrongCnt, detail };
    }

    function countAnswered() {
      return state.items.filter(q => {
        const a = state.answers[q.id];
        if (q.type === 'mc') return typeof a === 'number';
        if (q.type === 'tf') return a && Object.keys(a).length === (q.stmts || []).length;
        if (q.type === 'sa') return String(a || '').trim().length > 0;
        if (q.type === 'essay') return a && (String(a.text || '').trim().length > 0 || Number(a.selfPts) > 0);
        return false;
      }).length;
    }

    function renderSvgIfAny(svgKey) {
      if (!svgKey || !window.XSCI9 || !window.XSCI9.SVGS || !window.XSCI9.SVGS[svgKey]) return '';
      const entry = window.XSCI9.SVGS[svgKey];
      const svg = typeof entry === 'string' ? entry : (entry.svg || '');
      return `<div class="my-2 p-2 rounded-xl bg-slate-50 border border-slate-200 cursor-zoom-in" onclick="XSCI9.openLightbox ? XSCI9.openLightbox('${esc(svgKey)}') : XSCI9.openSvgLightbox('${esc(svgKey)}')">${svg}</div>`;
    }

    function renderCard(q, idx) {
      const res = state.submitted && state.result ? state.result.detail[q.id] : null;
      const lvlBadge = q.lvl ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-extrabold">${esc(q.lvl)}</span>` : '';
      const varBadge = q.isVariant ? `<span class="px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 text-[10px] font-extrabold">🎲 Biến thể</span>` : '';
      const typeMap = { mc:'Phần I • TN', tf:'Phần II • Đ/S', sa:'Phần III • Ngắn', essay:'Phần IV • Tự luận' };
      const borderCls = !res ? 'border-slate-200' : res.ok ? 'border-emerald-400 bg-emerald-50/20' : 'border-rose-300 bg-rose-50/20';

      let body = '';
      if (q.type === 'mc') {
        const ua = state.answers[q.id];
        body = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2.5">${(q.opts || []).map((opt, oi) => {
          const picked = ua === oi;
          let cls = picked ? 'border-blue-600 bg-blue-50 text-blue-950 font-bold' : 'border-slate-200 bg-white hover:bg-slate-50';
          if (state.submitted) {
            if (oi === q.ans) cls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-extrabold';
            else if (picked && oi !== q.ans) cls = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
          }
          return `<button type="button" data-qid="${q.id}" data-oi="${oi}" class="ed-mc text-left p-2.5 rounded-xl border text-xs transition ${cls}" ${state.submitted ? 'disabled' : ''}><span class="font-black mr-1.5">${'ABCD'[oi]}.</span>${opt}</button>`;
        }).join('')}</div>`;
      } else if (q.type === 'tf') {
        const ua = state.answers[q.id] || {};
        body = `<div class="mt-2.5 space-y-1.5">${(q.stmts || []).map((st, si) => {
          const v = ua[si];
          const okSub = state.submitted && v === st.a;
          const rowBg = !state.submitted ? 'bg-slate-50 border-slate-200' : okSub ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300';
          return `<div class="p-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs ${rowBg}">
            <div class="flex-1"><strong class="mr-1">${'abcd'[si]})</strong>${st.t}${state.submitted ? ` <span class="ml-1 font-extrabold ${okSub?'text-emerald-700':'text-rose-700'}">[Đáp án: ${st.a?'Đúng':'Sai'}]</span>` : ''}</div>
            <div class="flex gap-1 shrink-0">
              <button type="button" data-qid="${q.id}" data-si="${si}" data-val="true" class="ed-tf px-2.5 py-1 rounded-lg text-[11px] font-extrabold border ${v===true?'bg-blue-600 text-white border-blue-700':'bg-white text-slate-700 border-slate-300'}" ${state.submitted?'disabled':''}>Đ</button>
              <button type="button" data-qid="${q.id}" data-si="${si}" data-val="false" class="ed-tf px-2.5 py-1 rounded-lg text-[11px] font-extrabold border ${v===false?'bg-amber-600 text-white border-amber-700':'bg-white text-slate-700 border-slate-300'}" ${state.submitted?'disabled':''}>S</button>
            </div>
          </div>`;
        }).join('')}</div>`;
      } else if (q.type === 'sa') {
        const ua = state.answers[q.id] || '';
        const expStr = Array.isArray(q.ans) ? q.ans[0] : q.ans;
        body = `<div class="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
          <input type="text" data-qid="${q.id}" value="${esc(ua)}" placeholder="Nhập đáp án (dấu phẩy hay chấm đều được)..." class="ed-sa flex-1 min-w-[180px] p-2 rounded-xl border border-slate-300 font-mono font-bold" ${state.submitted?'disabled':''} />
          ${q.unit ? `<span class="px-2.5 py-2 rounded-xl bg-slate-100 border font-bold text-slate-700">${esc(q.unit)}</span>` : ''}
          ${state.submitted ? `<span class="px-2.5 py-1.5 rounded-xl font-extrabold ${res.ok?'bg-emerald-100 text-emerald-800':'bg-rose-100 text-rose-800'}">${res.ok?'✅ Chính xác':'❌ Đáp án: ' + esc(expStr)}</span>` : ''}
        </div>`;
      } else if (q.type === 'essay') {
        const ua = state.answers[q.id] || { text: '', selfPts: 0, showKey: false };
        const maxP = q.maxPts || 1.0;
        const rubricHtml = Array.isArray(q.rubric)
          ? `<ul class="space-y-1">${q.rubric.map(r => `<li class="flex justify-between gap-2"><span>• ${r.step}</span><strong class="text-emerald-800 shrink-0">+${r.pts}đ</strong></li>`).join('')}</ul>`
          : `<div>${q.exp || ''}</div>`;
        body = `<div class="mt-2.5 space-y-2 text-xs">
          <textarea data-qid="${q.id}" rows="2" placeholder="Gõ dàn ý hoặc lời giải nháp của bạn..." class="ed-es-txt w-full p-2.5 rounded-xl border border-slate-300 text-xs">${esc(ua.text || '')}</textarea>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button type="button" data-qid="${q.id}" class="ed-es-toggle px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 font-extrabold">${ua.showKey || state.submitted ? '🙈 Ẩn hướng dẫn chấm' : '👁 Xem hướng dẫn chấm'}</button>
            <label class="inline-flex items-center gap-1.5 font-bold text-slate-700">Tự chấm (tối đa ${maxP}đ):
              <input type="number" min="0" max="${maxP}" step="0.25" data-qid="${q.id}" value="${ua.selfPts || 0}" class="ed-es-pts w-16 p-1 rounded-lg border text-center font-black" />
              ${state.submitted ? `<button type="button" class="ed-regrade px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold">Tính lại điểm</button>` : ''}
            </label>
          </div>
          ${(ua.showKey || state.submitted) ? `<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1"><div class="font-extrabold text-[11px] uppercase text-emerald-700">Hướng dẫn chấm chi tiết</div>${rubricHtml}</div>` : ''}
        </div>`;
      }

      const expBlock = (state.submitted && q.type !== 'essay' && q.exp)
        ? `<div class="mt-2.5 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950"><strong>💡 Giải thích:</strong> ${q.exp}</div>` : '';

      return `<div class="bg-white rounded-2xl border p-3.5 shadow-sm ${borderCls}">
        <div class="flex items-center justify-between gap-2 flex-wrap mb-1.5">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-black">Câu ${idx + 1}</span>
            <span class="px-2 py-0.5 rounded-full bg-violet-100 text-violet-900 text-[10px] font-extrabold">${typeMap[q.type] || q.type}</span>
            ${lvlBadge}${varBadge}
          </div>
          ${res ? `<span class="text-xs font-black ${res.ok?'text-emerald-700':'text-rose-700'}">+${res.pts}/${res.max}đ</span>` : ''}
        </div>
        <div class="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">${q.q}</div>
        ${renderSvgIfAny(q.svg)}
        ${body}
        ${expBlock}
      </div>`;
    }

    function render() {
      const cnt = {
        all: state.items.length,
        mc: state.items.filter(x => x.type === 'mc').length,
        tf: state.items.filter(x => x.type === 'tf').length,
        sa: state.items.filter(x => x.type === 'sa').length,
        essay: state.items.filter(x => x.type === 'essay').length
      };
      const done = countAnswered();
      const visible = state.tab === 'all' ? state.items : state.items.filter(x => x.type === state.tab);

      const banner = !state.isStatic
        ? `<div class="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-[11.5px] text-amber-950 flex items-center justify-between gap-2">
            <span>⚡ <strong>Chế độ luyện nhanh + Biến thể số liệu</strong> (${state.items.length} câu đủ 4 dạng). Khi nạp gói Chặng 5 (<code>data/q-bXX-bYY.js</code>) hoặc nạp JSON, hệ thống sẽ tự mở đủ <strong>30 câu/bài</strong>.</span>
          </div>`
        : `<div class="p-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-bold">✅ Đã nạp ngân hàng chuẩn CV 7991 (${state.items.length} câu).</div>`;

      const scoreBox = state.submitted && state.result
        ? `<div class="p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[11px] font-bold uppercase opacity-85">Kết quả bài luyện tập (Quy chuẩn thang 10)</div>
              <div class="text-2xl font-black">${state.result.score10} / 10 điểm <span class="text-xs font-bold opacity-90">(${state.result.earned}/${state.result.maxPts}đ thô)</span></div>
            </div>
            <div class="text-xs font-bold space-y-1 text-right">
              <div>${state.result.wrongCnt > 0 ? `📌 Đã lưu ${state.result.wrongCnt} câu chưa đạt vào Kho câu sai` : '🏆 Xuất sắc! Không có câu làm sai'}</div>
              <button id="ed-retry" class="px-3 py-1 rounded-xl bg-white text-slate-900 font-extrabold">🔄 Làm lại &amp; Trộn đề</button>
            </div>
          </div>` : '';

      const tabsHtml = [
        ['all', `Tất cả (${cnt.all})`], ['mc', `P.I TN (${cnt.mc})`], ['tf', `P.II Đ/S (${cnt.tf})`],
        ['sa', `P.III Ngắn (${cnt.sa})`], ['essay', `P.IV TL (${cnt.essay})`]
      ].map(([k, l]) => `<button data-et="${k}" class="ed-tab px-2.5 py-1 rounded-xl text-[11px] font-extrabold ${state.tab===k?'bg-violet-600 text-white':'bg-white border border-slate-200 text-slate-700'}">${l}</button>`).join('');

      container.innerHTML = `
        <div class="space-y-3">
          ${banner}
          ${scoreBox}
          <div class="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded-2xl border border-slate-200">
            <div class="flex flex-wrap gap-1">${tabsHtml}</div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button id="ed-var" class="px-2.5 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 hover:bg-teal-100 text-[11px] font-extrabold">🎲 Đổi số liệu</button>
              <button id="ed-print" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-extrabold">🖨 In đề</button>
              ${!state.submitted ? `<button id="ed-submit" class="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-extrabold shadow-sm">✅ Nộp bài (${done}/${cnt.all})</button>` : ''}
            </div>
          </div>
          <div class="space-y-2.5">${visible.map((q, i) => renderCard(q, i)).join('')}</div>
          ${!state.submitted ? `<div class="pt-2 flex justify-end"><button id="ed-submit-b" class="px-5 py-2.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-black shadow-lg">✅ Nộp bài &amp; Chấm điểm CV 7991</button></div>` : ''}
        </div>`;

      renderMath(container);

      // Events
      container.querySelectorAll('.ed-tab').forEach(b => b.addEventListener('click', () => { state.tab = b.dataset.et; render(); }));
      container.querySelectorAll('.ed-mc').forEach(b => b.addEventListener('click', () => {
        state.answers[b.dataset.qid] = +b.dataset.oi; render();
      }));
      container.querySelectorAll('.ed-tf').forEach(b => b.addEventListener('click', () => {
        const qid = b.dataset.qid;
        state.answers[qid] = state.answers[qid] || {};
        state.answers[qid][+b.dataset.si] = b.dataset.val === 'true';
        render();
      }));
      container.querySelectorAll('.ed-sa').forEach(inp => inp.addEventListener('input', e => {
        state.answers[inp.dataset.qid] = e.target.value;
        const btn = container.querySelector('#ed-submit');
        if (btn) btn.textContent = `✅ Nộp bài (${countAnswered()}/${state.items.length})`;
      }));
      container.querySelectorAll('.ed-es-txt').forEach(ta => ta.addEventListener('input', e => {
        const qid = ta.dataset.qid;
        state.answers[qid] = state.answers[qid] || { text: '', selfPts: 0, showKey: false };
        state.answers[qid].text = e.target.value;
      }));
      container.querySelectorAll('.ed-es-pts').forEach(inp => {
        inp.addEventListener('input', e => {
          const qid = inp.dataset.qid;
          state.answers[qid] = state.answers[qid] || { text: '', selfPts: 0, showKey: false };
          state.answers[qid].selfPts = parseFloat(e.target.value) || 0;
        });
        inp.addEventListener('change', () => {
          if (state.submitted) { state.result = computeScore(); render(); }
        });
      });
      container.querySelectorAll('.ed-regrade').forEach(b => b.addEventListener('click', () => {
        state.result = computeScore();
        toast(`✅ Đã cập nhật tổng điểm: ${state.result.score10}/10`);
        render();
      }));
      container.querySelectorAll('.ed-es-toggle').forEach(b => b.addEventListener('click', () => {
        const qid = b.dataset.qid;
        state.answers[qid] = state.answers[qid] || { text: '', selfPts: 0, showKey: false };
        state.answers[qid].showKey = !state.answers[qid].showKey;
        render();
      }));

      const doSubmit = () => {
        state.submitted = true;
        state.result = computeScore();
        toast(`🎯 Hoàn thành! Điểm quy chuẩn: ${state.result.score10}/10`);
        render();
        container.scrollTop = 0;
      };
      const sb1 = container.querySelector('#ed-submit'), sb2 = container.querySelector('#ed-submit-b');
      if (sb1) sb1.addEventListener('click', doSubmit);
      if (sb2) sb2.addEventListener('click', doSubmit);

      const retryBtn = container.querySelector('#ed-retry');
      if (retryBtn) retryBtn.addEventListener('click', () => { prepareDeck(true); render(); });

      const varBtn = container.querySelector('#ed-var');
      if (varBtn) varBtn.addEventListener('click', () => {
        prepareDeck(true);
        toast('🎲 Đã trộn đề và sinh số liệu biến thể mới!');
        render();
      });

      const prBtn = container.querySelector('#ed-print');
      if (prBtn) prBtn.addEventListener('click', () => {
        const tools = window.XSCI9 && (window.XSCI9.EXAM_TOOLS || window.XSCI9.examTools);
        if (tools && typeof tools.openPrintDialog === 'function') {
          tools.openPrintDialog(`Bài tập ${ls.title}`, state.items);
        } else {
          toast('⏳ Chức năng In đề 2 chế độ sẽ kích hoạt khi nạp Chặng 3C (js/exam-tools.js).');
        }
      });
    }

    render();
  }

  // Đăng ký tương thích kép với index.html (và chia sẻ tiện ích chấm điểm cho 3B & 3C)
  const API = {
    open: openDrawerUI,
    scoreTF, gradeShort, cloneAndShuffleMC, shuffleArr,
    getWrongBank, saveWrongBank, addWrongQuestion, removeWrongQuestion,
    generateProceduralForLesson, buildFallbackPack, loadPackForLesson
  };

  if (window.XSCI9) {
    window.XSCI9.EXAM_SHARED = API;
    if (typeof window.XSCI9.registerExamDrawer === 'function') window.XSCI9.registerExamDrawer(API);
    if (typeof window.XSCI9.registerDrawer === 'function') {
      window.XSCI9.registerDrawer((lid, bodyEl, titleEl, subEl) => openDrawerUI(bodyEl, lid, titleEl, subEl));
    }
    window.XSCI9.EXAM_DRAWER = API;
  }
})();
