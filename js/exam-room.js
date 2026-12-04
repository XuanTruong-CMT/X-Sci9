/**
 * X-Sci 9 Pro — Nhóm 3, Chặng 3B: Phòng thi 21 Đề chuẩn CV 7991
 * Đường dẫn: js/exam-room.js
 * Gồm: 14 Đề kiểm tra cuối Chương (45') + 7 Đề GK, CK & Tổng ôn cuối năm (60–90')
 * Tính năng: Tự động bốc đề theo ma trận CV 7991 (70% TNKQ + 30% Tự luận),
 * đồng hồ đếm ngược, bảng điều hướng câu + đánh dấu xem lại, xác nhận nộp/thoát,
 * lưu lịch sử điểm & Kho câu làm sai, tích hợp Tab Kho câu sai & JSON (Chặng 3C).
 */
(function () {
  const LS_HIST = 'xsci9_exam_history_v1';

  const U = () => (window.XSCI9 && window.XSCI9.utils) || window.XSCI9 || {};
  const SH = () => (window.XSCI9 && window.XSCI9.EXAM_SHARED) || {};
  const esc = s => (U().esc ? U().esc(s) : String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'));
  const loadJ = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } };
  const saveJ = (k, d) => { try { localStorage.setItem(k, JSON.stringify(d)); } catch (e) {} };
  const toast = m => (U().showToast ? U().showToast(m) : null);
  const renderMath = el => (U().renderMath ? U().renderMath(el) : null);

  // Fallback helpers nếu exam-drawer.js chưa nạp
  const scoreTF = c => SH().scoreTF ? SH().scoreTF(c) : ([0, 0.1, 0.25, 0.5, 1.0][Math.max(0, Math.min(4, c))] || 0);
  const gradeShort = (u, e, t) => SH().gradeShort ? SH().gradeShort(u, e, t) : String(u || '').trim().replace(',', '.') === String(Array.isArray(e) ? e[0] : e).trim().replace(',', '.');
  const shuffleArr = arr => {
    if (SH().shuffleArr) return SH().shuffleArr(arr);
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const cloneMC = q => SH().cloneAndShuffleMC ? SH().cloneAndShuffleMC(q) : { ...q };

  // =========================================================================
  // 1. DANH MỤC 21 ĐỀ THI CHUẨN CV 7991 (14 ĐỀ CHƯƠNG + 7 ĐỀ GK, CK & TỔNG ÔN)
  // =========================================================================
  function getChapterLessonIds(chIds) {
    const all = (window.XSCI9 && window.XSCI9.ALL_CHAPTERS) || [];
    const out = [];
    chIds.forEach(cid => {
      const ch = all.find(c => c.id === cid);
      if (ch && ch.lessons) ch.lessons.forEach(ls => out.push(ls.id));
    });
    return out;
  }

  function buildExamCatalog() {
    const chs = (window.XSCI9 && window.XSCI9.ALL_CHAPTERS) || [];
    const chapterExams = chs.map(ch => ({
      id: `ex_${ch.id}`,
      group: 'chapter',
      sub: ch.subId,
      badge: `${ch.subIcon} ${ch.short}`,
      title: `Đề kiểm tra ${ch.name}`,
      desc: `${ch.lessons.length} bài học • Ma trận CV 7991 (7đ TNKQ + 3đ Tự luận)`,
      minutes: 45,
      lessonIds: ch.lessons.map(l => l.id),
      matrix: { mc: 12, tf: 2, sa: 4, essay: 3, mcPts: 0.25, tfPts: 1.0, saPts: 0.5, esPts: 1.0 }
    }));

    const specialExams = [
      {
        id: 'ex_ghk1', group: 'special', sub: 'mixed', badge: '📘 Giữa HK I',
        title: 'Đề kiểm tra Giữa Học kì I – KHTN 9',
        desc: 'Chương I, II (Vật lí) • Chương VI (Hóa học) • Chương XI (Sinh học)',
        minutes: 60, chIds: ['ch1', 'ch2', 'ch6', 'ch11'],
        matrix: { mc: 16, tf: 2, sa: 4, essay: 3, mcPts: 0.25, tfPts: 1.0, saPts: 0.25, esPts: 1.0 }
      },
      {
        id: 'ex_chk1', group: 'special', sub: 'mixed', badge: '📙 Cuối HK I',
        title: 'Đề kiểm tra Cuối Học kì I – KHTN 9',
        desc: 'Tổng hợp Học kì I: Chương I–III, VI–VII, XI (chuẩn CV 7991)',
        minutes: 60, chIds: ['ch1', 'ch2', 'ch3', 'ch6', 'ch7', 'ch11'],
        matrix: { mc: 16, tf: 2, sa: 4, essay: 3, mcPts: 0.25, tfPts: 1.0, saPts: 0.25, esPts: 1.0 }
      },
      {
        id: 'ex_ghk2', group: 'special', sub: 'mixed', badge: '📗 Giữa HK II',
        title: 'Đề kiểm tra Giữa Học kì II – KHTN 9',
        desc: 'Chương III, IV (Vật lí) • Chương VIII, IX (Hóa học) • Chương XII (Sinh học)',
        minutes: 60, chIds: ['ch3', 'ch4', 'ch8', 'ch9', 'ch12'],
        matrix: { mc: 16, tf: 2, sa: 4, essay: 3, mcPts: 0.25, tfPts: 1.0, saPts: 0.25, esPts: 1.0 }
      },
      {
        id: 'ex_chk2', group: 'special', sub: 'mixed', badge: '📕 Cuối HK II',
        title: 'Đề kiểm tra Cuối Học kì II – KHTN 9',
        desc: 'Tổng hợp Học kì II: Chương IV–V, VIII–X, XII–XIV (chuẩn CV 7991)',
        minutes: 60, chIds: ['ch4', 'ch5', 'ch8', 'ch9', 'ch10', 'ch12', 'ch13', 'ch14'],
        matrix: { mc: 16, tf: 2, sa: 4, essay: 3, mcPts: 0.25, tfPts: 1.0, saPts: 0.25, esPts: 1.0 }
      },
      {
        id: 'ex_th_phy', group: 'special', sub: 'physics', badge: '⚡ Tổng ôn Lý',
        title: 'Đề Tổng ôn Cuối năm – Phân môn Vật lí 9',
        desc: 'Chương I–V: Cơ năng, Ánh sáng, Điện học, Điện từ & Năng lượng (chuẩn CV 7991)',
        minutes: 60, chIds: ['ch1', 'ch2', 'ch3', 'ch4', 'ch5'],
        matrix: { mc: 16, tf: 2, sa: 4, essay: 3, mcPts: 0.25, tfPts: 1.0, saPts: 0.25, esPts: 1.0 }
      },
      {
        id: 'ex_th_chem', group: 'special', sub: 'chemistry', badge: '⚗️ Tổng ôn Hóa',
        title: 'Đề Tổng ôn Cuối năm – Phân môn Hóa học 9',
        desc: 'Chương VI–X: Kim loại – Phi kim, Hữu cơ, Carbohydrate, Polymer & Vỏ Trái Đất',
        minutes: 60, chIds: ['ch6', 'ch7', 'ch8', 'ch9', 'ch10'],
        matrix: { mc: 16, tf: 2, sa: 4, essay: 3, mcPts: 0.25, tfPts: 1.0, saPts: 0.25, esPts: 1.0 }
      },
      {
        id: 'ex_th_full', group: 'special', sub: 'mixed', badge: '🏆 Tổng ôn KHTN 9',
        title: 'Đề Tổng ôn Cuối năm KHTN 9 – Đủ 3 phân môn (90 phút)',
        desc: 'Phủ cân bằng Lý – Hóa – Sinh (14 Chương • 51 Bài) chuẩn kiểm tra định kì CV 7991',
        minutes: 90, chIds: ['ch1','ch2','ch3','ch4','ch5','ch6','ch7','ch8','ch9','ch10','ch11','ch12','ch13','ch14'],
        matrix: { mc: 12, tf: 3, sa: 4, essay: 3, mcPts: 0.25, tfPts: 1.0, saPts: 0.25, esPts: 1.0 }
      }
    ].map(ex => ({ ...ex, lessonIds: getChapterLessonIds(ex.chIds) }));

    return [...chapterExams, ...specialExams];
  }

  // =========================================================================
  // 2. BỘ BỐC ĐỀ THEO MA TRẬN CV 7991 TỪ NGÂN HÀNG CÂU HỎI
  // =========================================================================
  async function assembleExamQuestions(exam) {
    const lids = shuffleArr(exam.lessonIds || []);
    const pools = { mc: [], tf: [], sa: [], essay: [] };
    let staticLoaded = 0;

    // Phân bổ đều số bài giữa 3 phân môn (Vật lí / Hóa học / Sinh học) nếu đề tổng hợp > 18 bài
    let sampleLids = lids;
    if (lids.length > 18 && window.XSCI9 && window.XSCI9.getLesson) {
      const bySub = { physics: [], chemistry: [], biology: [] };
      lids.forEach(id => {
        const ls = window.XSCI9.getLesson(id);
        if (ls && bySub[ls.subId]) bySub[ls.subId].push(id);
      });
      const activeSubs = Object.keys(bySub).filter(k => bySub[k].length > 0);
      const perSub = Math.ceil(18 / Math.max(1, activeSubs.length));
      sampleLids = [];
      activeSubs.forEach(k => sampleLids.push(...bySub[k].slice(0, perSub)));
      sampleLids = sampleLids.slice(0, 18);
    }
    for (const lid of sampleLids) {
      let pack = null;
      if (SH().loadPackForLesson) {
        pack = await SH().loadPackForLesson(lid);
      } else {
        const arr = (window.XSCI9 && window.XSCI9.QUESTIONS && window.XSCI9.QUESTIONS[lid]) || [];
        pack = { items: arr, isStatic: arr.length > 0 };
      }
      if (pack.isStatic) staticLoaded++;
      (pack.items || []).forEach(q => {
        if (pools[q.type]) pools[q.type].push((q.type === 'mc' || q.type === 'tf') ? cloneMC(q) : { ...q });
      });
      if (SH().generateProceduralForLesson) {
        SH().generateProceduralForLesson(lid).forEach(v => pools.sa.push(v));
      }
    }

    const pickUniq = (arr, need) => {
      const seen = new Set(), out = [];
      const getSub = item => {
        const ls = item.lessonId && window.XSCI9 && window.XSCI9.getLesson && window.XSCI9.getLesson(item.lessonId);
        return ls ? ls.subId : 'other';
      };
      const buckets = {};
      shuffleArr(arr).forEach(item => {
        const key = item.id || item.q;
        if (seen.has(key)) return;
        seen.add(key);
        const s = getSub(item);
        (buckets[s] = buckets[s] || []).push(item);
      });
      const keys = shuffleArr(Object.keys(buckets));
      let added = true;
      while (out.length < need && added) {
        added = false;
        for (const k of keys) {
          if (buckets[k].length && out.length < need) {
            out.push(buckets[k].shift());
            added = true;
          }
        }
      }
      return out;
    };

    const m = exam.matrix;
    const mc = pickUniq(pools.mc, m.mc).map(q => ({ ...q, _pts: m.mcPts }));
    const tf = pickUniq(pools.tf, m.tf).map(q => ({ ...q, _pts: m.tfPts }));
    const sa = pickUniq(pools.sa, m.sa).map(q => ({ ...q, _pts: m.saPts }));
    const essay = pickUniq(pools.essay, m.essay).map(q => ({ ...q, _pts: m.esPts || q.maxPts || 1.0 }));
    return { items: [...mc, ...tf, ...sa, ...essay], staticLoaded, totalSampled: sampleLids.length };
  }

  // =========================================================================
  // 3. TRẠNG THÁI & ĐIỀU KHIỂN PHÒNG THI (LOBBY + ACTIVE EXAM + REPORT)
  // =========================================================================
  let timerId = null;
  let hostEl = null;
  let lobbyTab = 'chapter';
  let subFilter = 'all';
  let session = null; // { exam, items, answers, flags, secLeft, submitted, result, staticLoaded }

  function clearTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }
  function fmtClock(sec) {
    const s = Math.max(0, sec | 0);
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function isAnswered(q, ans) {
    if (q.type === 'mc') return typeof ans === 'number';
    if (q.type === 'tf') return ans && Object.keys(ans).length === (q.stmts || []).length;
    if (q.type === 'sa') return String(ans || '').trim().length > 0;
    if (q.type === 'essay') return ans && (String(ans.text || '').trim().length > 0 || Number(ans.selfPts) > 0);
    return false;
  }

  function gradeSession(isRegrade) {
    let earned = 0, maxPts = 0, wrongCnt = 0;
    const detail = {};
    session.items.forEach(q => {
      const m = q._pts || 0.25;
      maxPts += m;
      if (q.type === 'mc') {
        const ok = session.answers[q.id] === q.ans;
        if (ok) earned += m; else { wrongCnt++; if (SH().addWrongQuestion) SH().addWrongQuestion(q, q.lessonId); }
        detail[q.id] = { ok, pts: ok ? m : 0, max: m };
      } else if (q.type === 'tf') {
        const ua = session.answers[q.id] || {};
        let rSub = 0;
        (q.stmts || []).forEach((s, i) => { if (ua[i] === s.a) rSub++; });
        const p = +(scoreTF(rSub) * m).toFixed(2);
        earned += p;
        const ok = rSub === 4;
        if (!ok) { wrongCnt++; if (SH().addWrongQuestion) SH().addWrongQuestion(q, q.lessonId); }
        detail[q.id] = { ok, rSub, pts: p, max: m };
      } else if (q.type === 'sa') {
        const ok = gradeShort(session.answers[q.id], q.ans, q.tol || 0.02);
        if (ok) earned += m; else { wrongCnt++; if (SH().addWrongQuestion) SH().addWrongQuestion(q, q.lessonId); }
        detail[q.id] = { ok, pts: ok ? m : 0, max: m };
      } else if (q.type === 'essay') {
        const sp = Math.min(m, Math.max(0, Number((session.answers[q.id] && session.answers[q.id].selfPts) || 0)));
        earned += sp;
        detail[q.id] = { ok: sp >= m * 0.75, pts: +sp.toFixed(2), max: m };
      }
    });
    const score10 = maxPts > 0 ? +(earned / maxPts * 10).toFixed(2) : 0;
    const hist = loadJ(LS_HIST, {});
    const prev = hist[session.exam.id] || { best: 0, tries: 0 };
    hist[session.exam.id] = { best: Math.max(prev.best, score10), last: score10, tries: isRegrade ? Math.max(1, prev.tries) : (prev.tries + 1), at: Date.now() };
    saveJ(LS_HIST, hist);
    return { earned: +earned.toFixed(2), maxPts: +maxPts.toFixed(2), score10, wrongCnt, detail };
  }

  function submitExam(autoByTime) {
    if (!session || session.submitted) return;
    if (!autoByTime) {
      const done = session.items.filter(q => isAnswered(q, session.answers[q.id])).length;
      const msg = done < session.items.length
        ? `Bạn mới làm ${done}/${session.items.length} câu. Xác nhận nộp bài ngay?`
        : 'Xác nhận nộp bài và chấm điểm chuẩn CV 7991?';
      if (!window.confirm(msg)) return;
    }
    clearTimer();
    session.submitted = true;
    session.result = gradeSession();
    toast(autoByTime ? '⏰ Hết giờ! Hệ thống đã tự động nộp bài.' : `🏆 Hoàn thành! Điểm: ${session.result.score10}/10`);
    renderActiveExam();
    if (hostEl) hostEl.scrollTop = 0;
  }

  function exitExam() {
    if (session && !session.submitted) {
      if (!window.confirm('Bài thi đang chạy và chưa nộp. Bạn chắc chắn muốn thoát ra sảnh Phòng thi?')) return;
    }
    clearTimer();
    session = null;
    renderLobby();
  }

  async function startExam(examId) {
    const catalog = buildExamCatalog();
    const exam = catalog.find(x => x.id === examId);
    if (!exam || !hostEl) return;
    clearTimer();
    hostEl.innerHTML = `<div class="p-10 text-center space-y-2"><div class="text-3xl animate-pulse">⏳</div><div class="text-sm font-extrabold text-slate-700">Đang bốc đề chuẩn CV 7991 cho "${esc(exam.title)}"...</div></div>`;
    const built = await assembleExamQuestions(exam);
    session = {
      exam, items: built.items, staticLoaded: built.staticLoaded,
      answers: {}, flags: {}, secLeft: exam.minutes * 60,
      submitted: false, result: null
    };
    timerId = setInterval(() => {
      if (!session || session.submitted) return clearTimer();
      session.secLeft--;
      const clk = hostEl && hostEl.querySelector('#er-clock');
      if (clk) {
        clk.textContent = `⏱ ${fmtClock(session.secLeft)}`;
        clk.className = `px-3 py-1 rounded-xl font-mono text-xs font-black ${session.secLeft <= 60 ? 'bg-rose-600 text-white animate-pulse' : session.secLeft <= 300 ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-slate-900 text-white'}`;
      }
      if (session.secLeft <= 0) submitExam(true);
    }, 1000);
    renderActiveExam();
  }

  // --- GIAO DIỆN ĐANG LÀM BÀI THI ---
  function renderActiveExam() {
    if (!hostEl || !session) return;
    const ex = session.exam;
    const done = session.items.filter(q => isAnswered(q, session.answers[q.id])).length;

    const navGrid = session.items.map((q, i) => {
      const ansd = isAnswered(q, session.answers[q.id]);
      const flg = !!session.flags[q.id];
      let cls = 'bg-slate-100 text-slate-600 border-slate-200';
      if (session.submitted && session.result) {
        const d = session.result.detail[q.id];
        cls = d && d.ok ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-rose-500 text-white border-rose-600';
      } else if (flg) {
        cls = 'bg-amber-400 text-slate-950 border-amber-500';
      } else if (ansd) {
        cls = 'bg-blue-600 text-white border-blue-700';
      }
      return `<button type="button" data-jump="${i}" class="er-jump w-8 h-8 rounded-lg border text-xs font-black transition hover:scale-105 ${cls}">${i + 1}</button>`;
    }).join('');

    const sections = [
      { type: 'mc',    title: 'PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN' },
      { type: 'tf',    title: 'PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI (CHẤM LŨY TIẾN CV 7991)' },
      { type: 'sa',    title: 'PHẦN III. CÂU TRẢ LỜI NGẮN' },
      { type: 'essay', title: 'PHẦN IV. TỰ LUẬN' }
    ];

    let qIdxGlobal = 0;
    const bodySections = sections.map(sec => {
      const list = session.items.filter(q => q.type === sec.type);
      if (!list.length) return '';
      const cards = list.map(q => {
        const idx = qIdxGlobal++;
        const res = session.submitted && session.result ? session.result.detail[q.id] : null;
        const flg = !!session.flags[q.id];
        let inner = '';
        if (q.type === 'mc') {
          const ua = session.answers[q.id];
          inner = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">${(q.opts || []).map((o, oi) => {
            const p = ua === oi;
            let c = p ? 'border-blue-600 bg-blue-50 font-bold text-blue-950' : 'border-slate-200 bg-white hover:bg-slate-50';
            if (session.submitted) {
              if (oi === q.ans) c = 'border-emerald-600 bg-emerald-50 font-extrabold text-emerald-950';
              else if (p && oi !== q.ans) c = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
            }
            return `<button type="button" data-qid="${q.id}" data-oi="${oi}" class="er-mc text-left p-2 rounded-xl border text-xs ${c}" ${session.submitted?'disabled':''}><strong class="mr-1">${'ABCD'[oi]}.</strong>${o}</button>`;
          }).join('')}</div>`;
        } else if (q.type === 'tf') {
          const ua = session.answers[q.id] || {};
          inner = `<div class="mt-2 space-y-1.5">${(q.stmts || []).map((st, si) => {
            const v = ua[si], okS = session.submitted && v === st.a;
            const bg = !session.submitted ? 'bg-slate-50 border-slate-200' : okS ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300';
            return `<div class="p-2 rounded-xl border flex items-center justify-between gap-2 text-xs ${bg}">
              <div class="flex-1"><strong>${'abcd'[si]})</strong> ${st.t}${session.submitted ? ` <strong class="${okS?'text-emerald-700':'text-rose-700'}">[${st.a?'Đúng':'Sai'}]</strong>` : ''}</div>
              <div class="flex gap-1 shrink-0">
                <button type="button" data-qid="${q.id}" data-si="${si}" data-val="true" class="er-tf px-2.5 py-1 rounded-lg text-[11px] font-extrabold border ${v===true?'bg-blue-600 text-white border-blue-700':'bg-white border-slate-300'}" ${session.submitted?'disabled':''}>Đ</button>
                <button type="button" data-qid="${q.id}" data-si="${si}" data-val="false" class="er-tf px-2.5 py-1 rounded-lg text-[11px] font-extrabold border ${v===false?'bg-amber-600 text-white border-amber-700':'bg-white border-slate-300'}" ${session.submitted?'disabled':''}>S</button>
              </div>
            </div>`;
          }).join('')}</div>`;
        } else if (q.type === 'sa') {
          const ua = session.answers[q.id] || '';
          const expStr = Array.isArray(q.ans) ? q.ans[0] : q.ans;
          inner = `<div class="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <input type="text" data-qid="${q.id}" value="${esc(ua)}" placeholder="Nhập đáp án..." class="er-sa flex-1 min-w-[160px] p-2 rounded-xl border border-slate-300 font-mono font-bold" ${session.submitted?'disabled':''}/>
            ${q.unit ? `<span class="px-2 py-1.5 rounded-lg bg-slate-100 border font-bold">${esc(q.unit)}</span>` : ''}
            ${session.submitted ? `<span class="px-2.5 py-1 rounded-lg font-extrabold ${res.ok?'bg-emerald-100 text-emerald-800':'bg-rose-100 text-rose-800'}">${res.ok?'✅ Đúng':'❌ ĐA: '+esc(expStr)}</span>` : ''}
          </div>`;
        } else if (q.type === 'essay') {
          const ua = session.answers[q.id] || { text: '', selfPts: 0 };
          const maxP = q._pts || 1.0;
          const rub = Array.isArray(q.rubric)
            ? q.rubric.map(r => `<div>• ${r.step} <strong>(+${r.pts}đ)</strong></div>`).join('')
            : (q.exp || '');
          inner = `<div class="mt-2 space-y-2 text-xs">
            <textarea data-qid="${q.id}" rows="2" placeholder="Trình bày lời giải / dàn ý..." class="er-es-t w-full p-2 rounded-xl border border-slate-300">${esc(ua.text || '')}</textarea>
            ${session.submitted ? `<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1"><div class="font-extrabold text-emerald-800">Hướng dẫn chấm (tối đa ${maxP}đ):</div>${rub}<label class="inline-flex items-center gap-1.5 pt-1 font-bold text-emerald-950">Cập nhật điểm tự luận: <input type="number" min="0" max="${maxP}" step="0.25" data-qid="${q.id}" value="${ua.selfPts || 0}" class="er-es-p w-16 p-1 rounded border text-center font-black"/> <button type="button" class="er-regrade px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold">Tính lại điểm</button></label></div>` : ''}
          </div>`;
        }

        const svgHtml = (q.svg && window.XSCI9 && window.XSCI9.SVGS && window.XSCI9.SVGS[q.svg])
          ? `<div class="my-2 p-2 rounded-xl bg-slate-50 border max-w-md">${typeof window.XSCI9.SVGS[q.svg] === 'string' ? window.XSCI9.SVGS[q.svg] : window.XSCI9.SVGS[q.svg].svg}</div>` : '';

        return `<div id="er-q-${idx}" class="bg-white rounded-2xl border p-3.5 shadow-sm ${!res?'border-slate-200':res.ok?'border-emerald-400':'border-rose-300'}">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <div class="flex items-center gap-1.5"><span class="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-black">Câu ${idx + 1}</span><span class="text-[10px] font-bold text-slate-500">(${q._pts}đ)</span></div>
            <div class="flex items-center gap-2">
              ${res ? `<span class="text-xs font-black ${res.ok?'text-emerald-700':'text-rose-700'}">+${res.pts}/${res.max}đ</span>` : ''}
              ${!session.submitted ? `<button type="button" data-flg="${q.id}" class="er-flg px-2 py-0.5 rounded-lg text-[10.5px] font-extrabold border ${flg?'bg-amber-400 text-slate-950 border-amber-500':'bg-slate-50 text-slate-600 border-slate-200'}">${flg?'🚩 Đã đánh dấu':'🏳 Xem lại'}</button>` : ''}
            </div>
          </div>
          <div class="text-xs sm:text-sm font-semibold text-slate-900">${q.q}</div>
          ${svgHtml}${inner}
          ${session.submitted && q.type !== 'essay' && q.exp ? `<div class="mt-2 p-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950"><strong>💡 Giải thích:</strong> ${q.exp}</div>` : ''}
        </div>`;
      }).join('');
      return `<div class="space-y-2.5"><div class="text-xs font-black uppercase tracking-wide text-rose-800 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-xl">${sec.title} (${list.length} câu)</div>${cards}</div>`;
    }).join('');

    const resultBanner = session.submitted && session.result
      ? `<div class="p-4 rounded-2xl bg-gradient-to-r from-rose-600 to-orange-600 text-white shadow-md flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-bold uppercase opacity-90">Bảng điểm phòng thi chuẩn CV 7991</div>
            <div class="text-2xl font-black">${session.result.score10} / 10 điểm <span class="text-xs font-bold opacity-90">(${session.result.earned}/${session.result.maxPts}đ)</span></div>
          </div>
          <div class="flex flex-wrap gap-2 text-xs">
            <button id="er-print-btn" class="px-3 py-2 rounded-xl bg-white text-slate-900 font-extrabold">🖨 In đề &amp; Đáp án</button>
            <button id="er-retake" class="px-3 py-2 rounded-xl bg-slate-900 text-white font-extrabold">🔄 Thi lại đề mới</button>
          </div>
        </div>` : '';

    hostEl.innerHTML = `
      <div class="space-y-4">
        <div class="sticky top-0 z-10 bg-white/95 backdrop-blur p-3 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <button id="er-back" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold shrink-0">← Sảnh thi</button>
            <div class="min-w-0"><div class="text-xs sm:text-sm font-black text-slate-900 truncate">${esc(ex.title)}</div><div class="text-[10.5px] font-bold text-slate-500">Đã làm: ${done}/${session.items.length} câu</div></div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span id="er-clock" class="px-3 py-1 rounded-xl bg-slate-900 text-white font-mono text-xs font-black">⏱ ${fmtClock(session.secLeft)}</span>
            <button id="er-print-top" class="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold">🖨 In đề</button>
            ${!session.submitted ? `<button id="er-submit" class="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black shadow-sm">✅ Nộp bài</button>` : ''}
          </div>
        </div>

        ${resultBanner}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div class="lg:col-span-9 space-y-4">${bodySections}</div>
          <aside class="lg:col-span-3 lg:sticky lg:top-20 bg-white rounded-2xl border border-slate-200 p-3.5 space-y-3 shadow-sm">
            <div class="text-xs font-black text-slate-900">🧭 Bảng điều hướng (${session.items.length} câu)</div>
            <div class="flex flex-wrap gap-1.5">${navGrid}</div>
            <div class="pt-2 border-t border-slate-100 text-[10.5px] text-slate-600 space-y-1 font-semibold">
              <div><span class="inline-block w-2.5 h-2.5 rounded bg-blue-600 mr-1"></span>Đã làm • <span class="inline-block w-2.5 h-2.5 rounded bg-amber-400 mr-1"></span>Đánh dấu</div>
              <div>Ngân hàng: ${session.staticLoaded > 0 ? `${session.staticLoaded} bài chuẩn tĩnh` : 'Chế độ sinh đề nhanh + Biến thể'}</div>
            </div>
          </aside>
        </div>
      </div>`;

    renderMath(hostEl);

    hostEl.querySelector('#er-back').addEventListener('click', exitExam);
    const sb = hostEl.querySelector('#er-submit'); if (sb) sb.addEventListener('click', () => submitExam(false));
    const rt = hostEl.querySelector('#er-retake'); if (rt) rt.addEventListener('click', () => startExam(ex.id));

    const openPrint = () => {
      const tools = window.XSCI9 && (window.XSCI9.EXAM_TOOLS || window.XSCI9.examTools);
      if (tools && typeof tools.openPrintDialog === 'function') tools.openPrintDialog(ex.title, session.items, ex.minutes);
      else toast('⏳ Nạp Chặng 3C (js/exam-tools.js) để mở hộp thoại In đề 2 chế độ Học sinh / Giáo viên.');
    };
    const pt1 = hostEl.querySelector('#er-print-top'), pt2 = hostEl.querySelector('#er-print-btn');
    if (pt1) pt1.addEventListener('click', openPrint);
    if (pt2) pt2.addEventListener('click', openPrint);

    hostEl.querySelectorAll('.er-jump').forEach(b => b.addEventListener('click', () => {
      const t = hostEl.querySelector(`#er-q-${b.dataset.jump}`);
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
    hostEl.querySelectorAll('.er-flg').forEach(b => b.addEventListener('click', () => {
      session.flags[b.dataset.flg] = !session.flags[b.dataset.flg]; renderActiveExam();
    }));
    hostEl.querySelectorAll('.er-mc').forEach(b => b.addEventListener('click', () => {
      session.answers[b.dataset.qid] = +b.dataset.oi; renderActiveExam();
    }));
    hostEl.querySelectorAll('.er-tf').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.qid; session.answers[id] = session.answers[id] || {};
      session.answers[id][+b.dataset.si] = b.dataset.val === 'true'; renderActiveExam();
    }));
    hostEl.querySelectorAll('.er-sa').forEach(inp => inp.addEventListener('input', e => {
      session.answers[inp.dataset.qid] = e.target.value;
    }));
    hostEl.querySelectorAll('.er-es-t').forEach(ta => ta.addEventListener('input', e => {
      const id = ta.dataset.qid; session.answers[id] = session.answers[id] || { text: '', selfPts: 0 };
      session.answers[id].text = e.target.value;
    }));
    hostEl.querySelectorAll('.er-es-p').forEach(inp => inp.addEventListener('input', e => {
      const id = inp.dataset.qid; session.answers[id] = session.answers[id] || { text: '', selfPts: 0 };
      session.answers[id].selfPts = parseFloat(e.target.value) || 0;
    }));
    hostEl.querySelectorAll('.er-regrade').forEach(b => b.addEventListener('click', () => {
      session.result = gradeSession(true); toast(`✅ Đã cập nhật tổng điểm: ${session.result.score10}/10`); renderActiveExam();
    }));
  }

  // --- GIAO DIỆN SẢNH PHÒNG THI (21 ĐỀ + KHO CÂU SAI + JSON) ---
  function renderLobby() {
    if (!hostEl) return;
    clearTimer();
    const catalog = buildExamCatalog();
    const hist = loadJ(LS_HIST, {});
    const wrongCnt = SH().getWrongBank ? SH().getWrongBank().length : 0;

    const tabs = [
      ['chapter', '📚 14 Đề Chương (45\')'],
      ['special', '🏆 7 Đề GK, CK & Tổng ôn'],
      ['wrong',   `📌 Kho câu làm sai (${wrongCnt})`],
      ['json',    '📥 Nạp / Xuất JSON']
    ];
    const navHtml = tabs.map(([k, l]) => `<button data-rt="${k}" class="er-tab px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${lobbyTab===k?'bg-rose-600 text-white shadow-sm':'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'}">${l}</button>`).join('');

    let mainHtml = '';
    if (lobbyTab === 'chapter' || lobbyTab === 'special') {
      const list = catalog.filter(x => x.group === lobbyTab && (lobbyTab === 'special' || subFilter === 'all' || x.sub === subFilter));
      const subBar = lobbyTab === 'chapter' ? `<div class="flex flex-wrap gap-1.5 mb-3">${[['all','Tất cả (14)'],['physics','⚡ Vật lí (5)'],['chemistry','⚗️ Hóa học (5)'],['biology','🧬 Sinh học (4)']].map(([s,l]) => `<button data-sf="${s}" class="er-sf px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${subFilter===s?'bg-slate-900 text-white':'bg-white border border-slate-200 text-slate-700'}">${l}</button>`).join('')}</div>` : '';
      mainHtml = subBar + `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">${list.map(ex => {
        const h = hist[ex.id];
        return `<div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-3 hover:border-rose-300 transition">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-extrabold">${ex.badge}</span>
              <span class="text-[11px] font-extrabold text-rose-700">⏱ ${ex.minutes} phút</span>
            </div>
            <div class="text-sm font-black text-slate-900 leading-snug">${esc(ex.title)}</div>
            <div class="text-[11.5px] text-slate-600">${esc(ex.desc)}</div>
          </div>
          <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold ${h?'text-emerald-700':'text-slate-400'}">${h ? `🏅 Cao nhất: ${h.best}/10 (${h.tries} lượt)` : 'Chưa thi thử'}</span>
            <button data-start="${ex.id}" class="er-start px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold shadow-sm">Vào thi →</button>
          </div>
        </div>`;
      }).join('')}</div>`;
    } else if (lobbyTab === 'wrong' || lobbyTab === 'json') {
      mainHtml = `<div id="er-tools-slot"></div>`;
    }

    hostEl.innerHTML = `<div class="space-y-4"><div class="flex flex-wrap gap-1.5">${navHtml}</div>${mainHtml}</div>`;

    hostEl.querySelectorAll('.er-tab').forEach(b => b.addEventListener('click', () => { lobbyTab = b.dataset.rt; renderLobby(); }));
    hostEl.querySelectorAll('.er-sf').forEach(b => b.addEventListener('click', () => { subFilter = b.dataset.sf; renderLobby(); }));
    hostEl.querySelectorAll('.er-start').forEach(b => b.addEventListener('click', () => startExam(b.dataset.start)));

    const slot = hostEl.querySelector('#er-tools-slot');
    if (slot) {
      const tools = window.XSCI9 && (window.XSCI9.EXAM_TOOLS || window.XSCI9.examTools);
      if (lobbyTab === 'wrong' && tools && typeof tools.renderWrongBank === 'function') tools.renderWrongBank(slot);
      else if (lobbyTab === 'json' && tools && typeof tools.renderJsonPanel === 'function') tools.renderJsonPanel(slot);
      else {
        slot.innerHTML = `<div class="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center max-w-lg mx-auto space-y-2">
          <div class="text-3xl">${lobbyTab === 'wrong' ? '📌' : '📥'}</div>
          <div class="text-sm font-black text-slate-900">${lobbyTab === 'wrong' ? `Kho câu làm sai (${wrongCnt} câu đã lưu)` : 'Quản lí Nạp / Xuất đề JSON'}</div>
          <div class="text-xs text-slate-600">Đặt tệp <code>js/exam-tools.js</code> (<strong>Chặng 3C</strong>) vào thư mục <code>js/</code> để kích hoạt giao diện ôn lại Kho câu sai, In đề 2 chế độ và Nạp/Xuất JSON.</div>
        </div>`;
      }
    }
  }

  function renderRoom(container, opts) {
    hostEl = container;
    if (opts && opts.tab) lobbyTab = opts.tab;
    if (session && !session.submitted) renderActiveExam();
    else renderLobby();
  }

  // Hỗ trợ tương thích kép với cả 2 bản index.html
  function openRoomCompat(opts) {
    if (document.getElementById('exam-room-body')) {
      document.getElementById('exam-room-modal').classList.remove('hidden');
      renderRoom(document.getElementById('exam-room-body'), opts || {});
    } else if (window.XSCI9 && typeof window.XSCI9.openModal === 'function') {
      window.XSCI9.openModal('🏆 Phòng thi Chuẩn CV 7991', '14 Đề Chương • 7 Đề GK, CK & Tổng ôn • Đồng hồ đếm ngược', '<div id="er-modal-host"></div>', 'bg-rose-900 text-white');
      renderRoom(document.getElementById('er-modal-host'), opts || {});
    }
  }
  openRoomCompat.render = renderRoom;
  openRoomCompat.startExam = startExam;
  openRoomCompat.buildExamCatalog = buildExamCatalog;
  openRoomCompat.clearTimer = clearTimer;
  openRoomCompat.isRunning = () => !!(session && !session.submitted);

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerExamRoom === 'function') window.XSCI9.registerExamRoom(openRoomCompat);
    window.XSCI9.EXAM_ROOM = openRoomCompat;
  }
})();
