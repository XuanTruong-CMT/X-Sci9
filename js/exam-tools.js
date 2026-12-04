/**
 * X-Sci 9 Pro — Nhóm 3, Chặng 3C: Tiện ích Quản trị Đề thi
 * Đường dẫn: js/exam-tools.js
 * Gồm: (1) In đề 2 chế độ (Học sinh có dòng kẻ / Giáo viên kèm đáp án & lời giải) |
 *      (2) Kho câu làm sai tương tác (luyện lại & tự xóa khi đúng) |
 *      (3) Nạp / Xuất ngân hàng câu hỏi JSON (lưu bền vững LocalStorage).
 */
(function () {
  const LS_CUSTOM_Q = 'xsci9_custom_q_v1';
  const LS_WRONG    = 'xsci9_wrong_bank_v1';

  const U  = () => (window.XSCI9 && window.XSCI9.utils) || window.XSCI9 || {};
  const SH = () => (window.XSCI9 && window.XSCI9.EXAM_SHARED) || {};
  const esc = s => (U().esc ? U().esc(s) : String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'));
  const loadJ = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; } };
  const saveJ = (k, d) => { try { localStorage.setItem(k, JSON.stringify(d)); } catch (e) {} };
  const toast = m => (U().showToast ? U().showToast(m) : null);
  const renderMath = el => (U().renderMath ? U().renderMath(el) : null);

  const getWrongBank = () => SH().getWrongBank ? SH().getWrongBank() : loadJ(LS_WRONG, []);
  const saveWrongBank = arr => SH().saveWrongBank ? SH().saveWrongBank(arr) : saveJ(LS_WRONG, arr);
  const removeWrong = id => {
    if (SH().removeWrongQuestion) SH().removeWrongQuestion(id);
    else saveWrongBank(getWrongBank().filter(x => x.id !== id));
  };
  const gradeShort = (u, e, t) => SH().gradeShort
    ? SH().gradeShort(u, e, t)
    : String(u || '').trim().replace(',', '.') === String(Array.isArray(e) ? e[0] : e).trim().replace(',', '.');

  // Tự động khôi phục câu hỏi JSON tùy chỉnh đã lưu trong LocalStorage
  function hydrateCustomQuestions() {
    const map = loadJ(LS_CUSTOM_Q, {});
    if (!window.XSCI9 || !map || typeof map !== 'object') return;
    Object.entries(map).forEach(([lid, arr]) => {
      if (!Array.isArray(arr) || !arr.length) return;
      const existing = (window.XSCI9.QUESTIONS && window.XSCI9.QUESTIONS[lid]) || [];
      const merged = [...existing];
      arr.forEach(q => {
        if (!merged.some(x => x.id === q.id)) merged.push(q);
      });
      if (typeof window.XSCI9.registerQuestions === 'function') {
        try { window.XSCI9.registerQuestions(lid, merged); } catch (e) { window.XSCI9.QUESTIONS[lid] = merged; }
      } else {
        window.XSCI9.QUESTIONS = window.XSCI9.QUESTIONS || {};
        window.XSCI9.QUESTIONS[lid] = merged;
      }
    });
  }

  // =========================================================================
  // 1. IN ĐỀ 2 CHẾ ĐỘ (HỌC SINH / GIÁO VIÊN) — NỀN TRẮNG CHUẨN A4
  // =========================================================================
  function getSvgMarkup(key) {
    if (!key || !window.XSCI9 || !window.XSCI9.SVGS || !window.XSCI9.SVGS[key]) return '';
    const v = window.XSCI9.SVGS[key];
    return typeof v === 'string' ? v : (v.svg || '');
  }

  function buildPrintHtml(title, items, minutes, mode, meta) {
    const isTeacher = mode === 'teacher';
    const school = (meta && meta.school) || 'TRƯỜNG THCS ..............................';
    const examCode = (meta && meta.code) || 'MÃ ĐỀ 901';
    const dur = minutes || 45;

    const groups = [
      { type: 'mc',    head: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn' },
      { type: 'tf',    head: 'PHẦN II. Câu trắc nghiệm đúng sai (Đ/S)' },
      { type: 'sa',    head: 'PHẦN III. Câu trắc nghiệm trả lời ngắn' },
      { type: 'essay', head: 'PHẦN IV. Tự luận' }
    ];

    const keyRows = [];
    let qNo = 0;

    const sectionsHtml = groups.map(g => {
      const list = (items || []).filter(x => x.type === g.type);
      if (!list.length) return '';
      const blocks = list.map(q => {
        qNo++;
        const n = qNo;
        const svg = getSvgMarkup(q.svg);
        const svgBox = svg ? `<div style="margin:6px 0;max-width:360px;">${svg}</div>` : '';
        let content = '';

        if (q.type === 'mc') {
          const ansLetter = 'ABCD'[q.ans] || '?';
          keyRows.push(`<strong>Câu ${n}:</strong> ${ansLetter}`);
          content = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 16px;margin-top:4px;font-size:12.5px;">${(q.opts || []).map((o, oi) => {
            const hl = isTeacher && oi === q.ans
              ? 'background:#dcfce7;border:1px solid #16a34a;border-radius:4px;padding:1px 5px;font-weight:700;color:#14532d;'
              : 'padding:1px 2px;';
            return `<div style="${hl}"><strong>${'ABCD'[oi]}.</strong> ${o}</div>`;
          }).join('')}</div>`;
        } else if (q.type === 'tf') {
          const tfKey = (q.stmts || []).map((s, si) => `${'abcd'[si]}-${s.a ? 'Đ' : 'S'}`).join(', ');
          keyRows.push(`<strong>Câu ${n}:</strong> ${tfKey}`);
          content = `<table style="width:100%;border-collapse:collapse;margin-top:5px;font-size:12px;">
            <thead><tr>
              <th style="border:1px solid #64748b;padding:3px 6px;text-align:left;background:#f8fafc;">Phát biểu</th>
              <th style="border:1px solid #64748b;padding:3px 6px;width:46px;text-align:center;background:#f8fafc;">Đúng</th>
              <th style="border:1px solid #64748b;padding:3px 6px;width:46px;text-align:center;background:#f8fafc;">Sai</th>
            </tr></thead>
            <tbody>${(q.stmts || []).map((s, si) => `<tr>
              <td style="border:1px solid #94a3b8;padding:3px 6px;"><strong>${'abcd'[si]})</strong> ${s.t}</td>
              <td style="border:1px solid #94a3b8;padding:3px;text-align:center;font-weight:800;color:#15803d;">${isTeacher && s.a ? '✔' : ''}</td>
              <td style="border:1px solid #94a3b8;padding:3px;text-align:center;font-weight:800;color:#be123c;">${isTeacher && !s.a ? '✔' : ''}</td>
            </tr>`).join('')}</tbody>
          </table>`;
        } else if (q.type === 'sa') {
          const ansStr = Array.isArray(q.ans) ? q.ans[0] : (q.ans || '');
          keyRows.push(`<strong>Câu ${n}:</strong> ${esc(ansStr)}${q.unit ? ' ' + esc(q.unit) : ''}`);
          content = isTeacher
            ? `<div style="margin-top:4px;padding:4px 8px;background:#dcfce7;border:1px solid #16a34a;border-radius:6px;font-size:12px;color:#14532d;"><strong>Đáp án:</strong> ${esc(ansStr)} ${q.unit ? esc(q.unit) : ''}</div>`
            : `<div style="margin-top:6px;font-size:12.5px;">Trả lời: ........................................................................ ${q.unit ? '(' + esc(q.unit) + ')' : ''}</div>`;
        } else if (q.type === 'essay') {
          if (isTeacher) {
            const rub = Array.isArray(q.rubric)
              ? q.rubric.map(r => `<div>• ${r.step} <strong>(${r.pts} điểm)</strong></div>`).join('')
              : `<div>${q.exp || ''}</div>`;
            content = `<div style="margin-top:5px;padding:6px 10px;background:#f0fdf4;border-left:3px solid #16a34a;font-size:12px;color:#14532d;"><strong>Hướng dẫn chấm:</strong>${rub}</div>`;
          } else {
            const lines = Array(5).fill('<div style="border-bottom:1px dotted #94a3b8;height:20px;"></div>').join('');
            content = `<div style="margin-top:4px;">${lines}</div>`;
          }
        }

        const expHtml = (isTeacher && q.type !== 'essay' && q.exp)
          ? `<div style="margin-top:4px;font-size:11.5px;color:#334155;background:#fffbeb;border-left:3px solid #d97706;padding:3px 8px;"><em>Giải thích:</em> ${q.exp}</div>` : '';

        return `<div style="margin-bottom:10px;page-break-inside:avoid;">
          <div style="font-size:13px;line-height:1.45;"><strong>Câu ${n}${q._pts ? ` (${q._pts}đ)` : ''}:</strong> ${q.q}</div>
          ${svgBox}${content}${expHtml}
        </div>`;
      }).join('');
      return `<div style="margin-top:12px;"><div style="font-weight:800;font-size:13px;text-transform:uppercase;border-bottom:1.5px solid #0f172a;padding-bottom:2px;margin-bottom:8px;">${g.head}</div>${blocks}</div>`;
    }).join('');

    const mcCount = (items || []).filter(x => x.type === 'mc').length;
    const studentAnswerStrip = (!isTeacher && mcCount > 0)
      ? `<div style="margin:10px 0;padding:6px 8px;border:1px solid #64748b;border-radius:6px;font-size:11.5px;">
          <strong>Phiếu trả lời nhanh Phần I (TN):</strong>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
            ${Array.from({ length: mcCount }, (_, i) => `<span style="border:1px solid #94a3b8;padding:2px 6px;border-radius:4px;">C${i+1}: ___</span>`).join('')}
          </div>
        </div>` : '';

    const teacherKeyTable = (isTeacher && keyRows.length)
      ? `<div style="margin-top:14px;padding:8px 10px;border:1.5px solid #0f172a;border-radius:8px;page-break-inside:avoid;">
          <div style="font-weight:800;font-size:12.5px;margin-bottom:6px;text-transform:uppercase;">BẢNG ĐÁP ÁN TÓM TẮT (DÀNH CHO GIÁO VIÊN)</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px 10px;font-size:11.5px;">${keyRows.map(r => `<div>${r}</div>`).join('')}</div>
        </div>` : '';

    return `
      <div style="font-family:'Be Vietnam Pro',Arial,sans-serif;color:#0f172a;max-width:780px;margin:0 auto;padding:6px 4px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:10px;">
          <div style="text-align:center;width:45%;">
            <div style="font-size:12px;font-weight:800;">${esc(school)}</div>
            <div style="font-size:11px;font-weight:700;margin-top:2px;">ĐỀ KIỂM TRA KHTN 9 (KNTT)</div>
            <div style="font-size:11px;margin-top:2px;"><em>${isTeacher ? 'BẢN GIÁO VIÊN (KÈM ĐÁP ÁN & LỜI GIẢI)' : 'BẢN HỌC SINH'}</em></div>
          </div>
          <div style="text-align:center;width:53%;">
            <div style="font-size:13.5px;font-weight:900;text-transform:uppercase;">${esc(title)}</div>
            <div style="font-size:11.5px;font-weight:700;margin-top:2px;">Thời gian làm bài: ${dur} phút • ${esc(examCode)}</div>
          </div>
        </div>
        ${!isTeacher ? `<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;"><span>Họ và tên: ................................................................</span><span>Lớp: 9/...... • Điểm: ............</span></div>` : ''}
        ${studentAnswerStrip}
        ${sectionsHtml}
        ${teacherKeyTable}
      </div>`;
  }

  function executePrint(html) {
    if (window.XSCI9 && typeof window.XSCI9.printExamHtml === 'function') {
      return window.XSCI9.printExamHtml(html);
    }
    let sheet = document.getElementById('print-exam-sheet') || document.getElementById('exam-print-root');
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.id = 'print-exam-sheet';
      document.body.appendChild(sheet);
    }
    sheet.innerHTML = html;
    renderMath(sheet);
    const wasDark = document.documentElement.classList.contains('dark');
    if (wasDark) document.documentElement.classList.remove('dark');
    document.body.classList.add('printing-exam', 'print-exam-mode');
    setTimeout(() => {
      window.print();
      document.body.classList.remove('printing-exam', 'print-exam-mode');
      if (wasDark) document.documentElement.classList.add('dark');
    }, 220);
  }

  function openPrintDialog(title, items, minutes) {
    const old = document.getElementById('xsci9-print-dlg');
    if (old) old.remove();
    const dlg = document.createElement('div');
    dlg.id = 'xsci9-print-dlg';
    dlg.className = 'no-print fixed inset-0 z-[85] flex items-center justify-center p-3';
    dlg.innerHTML = `
      <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px]" id="pd-bg"></div>
      <div class="relative z-10 w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
        <div class="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between">
          <div><div class="text-[10px] font-extrabold uppercase text-sky-300">Chuẩn khổ giấy A4 • Nền trắng</div><div class="text-sm font-black">🖨 In đề 2 chế độ</div></div>
          <button id="pd-x" class="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 font-bold">✕</button>
        </div>
        <div class="p-4 space-y-3 text-xs">
          <div class="p-2.5 rounded-xl bg-slate-50 border font-bold text-slate-800">${esc(title)} (${(items || []).length} câu • ${minutes || 45} phút)</div>
          <div class="grid grid-cols-2 gap-2">
            <label class="space-y-1 font-bold"><span>Tên trường (tuỳ chọn)</span><input id="pd-sch" type="text" value="TRƯỜNG THCS ..........................." class="w-full p-2 rounded-xl border text-xs"/></label>
            <label class="space-y-1 font-bold"><span>Mã đề</span><input id="pd-code" type="text" value="MÃ ĐỀ 901" class="w-full p-2 rounded-xl border text-xs font-mono font-bold"/></label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <button id="pd-stu" class="py-3 px-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black shadow-sm">📄 Bản Học sinh<div class="text-[10px] font-normal opacity-90 mt-0.5">Ẩn đáp án • Có dòng kẻ</div></button>
            <button id="pd-tea" class="py-3 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black shadow-sm">🔑 Bản Giáo viên<div class="text-[10px] font-normal opacity-90 mt-0.5">Tô đáp án + Lời giải</div></button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(dlg);
    const close = () => dlg.remove();
    dlg.querySelector('#pd-bg').addEventListener('click', close);
    dlg.querySelector('#pd-x').addEventListener('click', close);
    const run = mode => {
      const meta = { school: dlg.querySelector('#pd-sch').value.trim(), code: dlg.querySelector('#pd-code').value.trim() };
      close();
      executePrint(buildPrintHtml(title, items, minutes, mode, meta));
    };
    dlg.querySelector('#pd-stu').addEventListener('click', () => run('student'));
    dlg.querySelector('#pd-tea').addEventListener('click', () => run('teacher'));
  }

  // =========================================================================
  // 2. KHO CÂU LÀM SAI TƯƠNG TÁC (LUYỆN LẠI TRỰC TIẾP & TỰ ĐỘNG DỌN KHO)
  // =========================================================================
  function renderWrongBank(container) {
    const state = { sub: 'all', checked: {} };

    function getSubOf(q) {
      const ls = q.lessonId && window.XSCI9 && window.XSCI9.getLesson ? window.XSCI9.getLesson(q.lessonId) : null;
      return ls ? ls.subId : 'other';
    }

    function draw() {
      const all = getWrongBank();
      const list = all.filter(q => state.sub === 'all' || getSubOf(q) === state.sub);
      const subTabs = [['all', `Tất cả (${all.length})`], ['physics', '⚡ Vật lí'], ['chemistry', '⚗️ Hóa học'], ['biology', '🧬 Sinh học']];

      container.innerHTML = `
        <div class="space-y-3">
          <div class="bg-white rounded-2xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap gap-1.5">
              ${subTabs.map(([k, l]) => `<button data-ws="${k}" class="wb-sub px-3 py-1.5 rounded-xl text-xs font-extrabold ${state.sub===k?'bg-slate-900 text-white':'bg-slate-100 text-slate-700'}">${l}</button>`).join('')}
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${list.length ? `<button id="wb-print" class="px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs font-extrabold">🖨 In phiếu ôn (${list.length})</button>` : ''}
              ${all.length ? `<button id="wb-clear" class="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-extrabold">🗑 Xóa hết</button>` : ''}
            </div>
          </div>

          ${!list.length ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
              <div class="text-4xl">🎯</div>
              <div class="text-sm font-black text-emerald-700">Kho câu làm sai đang trống!</div>
              <div class="text-xs text-slate-500">Khi bạn nộp bài trong Drawer hoặc Phòng thi, các câu làm chưa đúng sẽ tự động lưu tại đây để luyện lại.</div>
            </div>
          ` : `<div class="space-y-2.5">${list.map((q, idx) => {
            const st = state.checked[q.id];
            const ls = q.lessonId && window.XSCI9 && window.XSCI9.getLesson ? window.XSCI9.getLesson(q.lessonId) : null;
            let body = '';
            if (q.type === 'mc') {
              body = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-2">${(q.opts || []).map((o, oi) => {
                let c = 'border-slate-200 bg-white hover:bg-slate-50';
                if (st) {
                  if (oi === q.ans) c = 'border-emerald-600 bg-emerald-50 font-extrabold text-emerald-950';
                  else if (st.pick === oi) c = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
                }
                return `<button type="button" data-qid="${q.id}" data-oi="${oi}" class="wb-mc text-left p-2 rounded-xl border text-xs ${c}"><strong>${'ABCD'[oi]}.</strong> ${o}</button>`;
              }).join('')}</div>`;
            } else if (q.type === 'sa') {
              const exp = Array.isArray(q.ans) ? q.ans[0] : q.ans;
              body = `<div class="mt-2 flex flex-wrap gap-2 items-center text-xs">
                <input type="text" data-qid="${q.id}" value="${esc((st && st.val) || '')}" placeholder="Nhập lại đáp án..." class="wb-sa-in flex-1 min-w-[160px] p-2 rounded-xl border font-mono font-bold"/>
                <button type="button" data-qid="${q.id}" class="wb-sa-go px-3 py-2 rounded-xl bg-blue-600 text-white font-extrabold">Kiểm tra</button>
                ${st ? `<span class="font-extrabold ${st.ok?'text-emerald-700':'text-rose-700'}">${st.ok?'✅ Đã làm đúng!':'❌ ĐA: '+esc(exp)}</span>` : ''}
              </div>`;
            } else if (q.type === 'tf') {
              body = `<div class="mt-2 space-y-1 text-xs">${(q.stmts || []).map((s, si) => `<div class="p-2 rounded-lg bg-slate-50 border"><strong>${'abcd'[si]})</strong> ${s.t} ${st ? `<strong class="${s.a?'text-emerald-700':'text-rose-700'}">[${s.a?'Đúng':'Sai'}]</strong>` : ''}</div>`).join('')}
                ${!st ? `<button type="button" data-qid="${q.id}" class="wb-tf-show mt-1 px-3 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-800 font-extrabold">👁 Xem đáp án chuẩn</button>` : ''}
              </div>`;
            }

            return `<div class="bg-white rounded-2xl border ${st && st.ok ? 'border-emerald-400 bg-emerald-50/20' : 'border-slate-200'} p-3.5 shadow-sm space-y-1.5">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-1.5">
                  <span class="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black">#${idx + 1}</span>
                  ${ls ? `<span class="text-[11px] font-bold text-slate-600">${esc(ls.title)}</span>` : ''}
                </div>
                <button type="button" data-del="${q.id}" class="wb-del px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${st && st.ok ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-emerald-100'}">✅ Đã hiểu — Xóa khỏi kho</button>
              </div>
              <div class="text-xs sm:text-sm font-semibold text-slate-900">${q.q}</div>
              ${body}
              ${st && q.exp ? `<div class="p-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950"><strong>💡 Giải thích:</strong> ${q.exp}</div>` : ''}
            </div>`;
          }).join('')}</div>`}
        </div>`;

      renderMath(container);

      container.querySelectorAll('.wb-sub').forEach(b => b.addEventListener('click', () => { state.sub = b.dataset.ws; draw(); }));
      const pb = container.querySelector('#wb-print');
      if (pb) pb.addEventListener('click', () => openPrintDialog('Phiếu Ôn tập Câu làm sai – KHTN 9', list, 30));
      const cb = container.querySelector('#wb-clear');
      if (cb) cb.addEventListener('click', () => { if (window.confirm('Xóa toàn bộ Kho câu làm sai?')) { saveWrongBank([]); draw(); toast('🗑 Đã làm sạch Kho câu sai.'); } });
      container.querySelectorAll('.wb-del').forEach(b => b.addEventListener('click', () => { removeWrong(b.dataset.del); toast('✅ Đã gỡ câu hỏi khỏi Kho câu sai!'); draw(); }));
      container.querySelectorAll('.wb-mc').forEach(b => b.addEventListener('click', () => {
        const q = list.find(x => x.id === b.dataset.qid); if (!q) return;
        const pick = +b.dataset.oi;
        state.checked[q.id] = { pick, ok: pick === q.ans };
        draw();
      }));
      container.querySelectorAll('.wb-sa-go').forEach(b => b.addEventListener('click', () => {
        const q = list.find(x => x.id === b.dataset.qid); if (!q) return;
        const inp = container.querySelector(`.wb-sa-in[data-qid="${q.id}"]`);
        const val = inp ? inp.value : '';
        state.checked[q.id] = { val, ok: gradeShort(val, q.ans, q.tol || 0.02) };
        draw();
      }));
      container.querySelectorAll('.wb-tf-show').forEach(b => b.addEventListener('click', () => {
        state.checked[b.dataset.qid] = { ok: true }; draw();
      }));
    }

    draw();
  }

  // =========================================================================
  // 3. QUẢN LÍ NẠP / XUẤT NGÂN HÀNG CÂU HỎI JSON
  // =========================================================================
  const SAMPLE_JSON = {
    b02: [
      {
        id: 'json_b02_mc1', type: 'mc', lvl: 'NB',
        q: 'Đơn vị của động năng trong hệ SI là gì?',
        opts: ['Jun (J)', 'Oát (W)', 'Niutơn (N)', 'Vôn (V)'],
        ans: 0, exp: 'Năng lượng (động năng, thế năng, cơ năng) có đơn vị là Jun (J).'
      },
      {
        id: 'json_b02_tf1', type: 'tf', lvl: 'TH',
        q: 'Xét một vật khối lượng $m = 2\\text{ kg}$ chuyển động với tốc độ $v = 4\\text{ m/s}$:',
        stmts: [
          { t: 'Động năng của vật bằng $16\\text{ J}$.', a: true },
          { t: 'Nếu tốc độ tăng gấp đôi thì động năng tăng gấp 2 lần.', a: false },
          { t: 'Động năng phụ thuộc vào khối lượng và tốc độ của vật.', a: true },
          { t: 'Khi vật dừng lại hẳn, động năng của vật bằng $0\\text{ J}$.', a: true }
        ],
        exp: '$W_đ = \\frac{1}{2}mv^2 = \\frac{1}{2}\\cdot 2\\cdot 4^2 = 16\\text{ J}$; tốc độ tăng 2 lần thì động năng tăng 4 lần.'
      },
      {
        id: 'json_b02_sa1', type: 'sa', lvl: 'TH', unit: 'J',
        q: 'Tính thế năng trọng trường của vật trọng lượng $P = 25\\text{ N}$ ở độ cao $h = 4\\text{ m}$ so với mặt đất.',
        ans: '100', exp: '$W_t = P\\cdot h = 25\\cdot 4 = 100\\text{ J}$.'
      },
      {
        id: 'json_b02_es1', type: 'essay', lvl: 'VD', maxPts: 1.0,
        q: 'Giải thích vì sao tuabin của nhà máy thủy điện thường được đặt ở vị trí càng thấp so với mặt nước hồ chứa càng tốt.',
        rubric: [
          { step: 'Nêu công thức thế năng trọng trường $W_t = Ph$.', pts: 0.5 },
          { step: 'Giải thích độ cao $h$ càng lớn thì thế năng nước càng lớn, chuyển hóa thành động năng làm quay tuabin càng mạnh.', pts: 0.5 }
        ]
      }
    ]
  };

  function downloadJsonFile(name, obj) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    toast(`⬇️ Đã tải tệp ${name}`);
  }

  function importJsonPayload(rawText, fallbackLessonId) {
    const data = JSON.parse(rawText);
    const customMap = loadJ(LS_CUSTOM_Q, {});
    let added = 0;
    const touchedLessons = new Set();

    function pushOne(lid, q) {
      if (!q || !q.q || !q.type) return;
      const target = q.lessonId || lid || fallbackLessonId || 'b01';
      const item = { ...q, lessonId: target, id: q.id || `imp_${target}_${Date.now()}_${Math.floor(Math.random()*999)}` };
      customMap[target] = customMap[target] || [];
      const idx = customMap[target].findIndex(x => x.id === item.id);
      if (idx >= 0) customMap[target][idx] = item; else customMap[target].push(item);
      touchedLessons.add(target);
      added++;
    }

    if (Array.isArray(data)) {
      data.forEach(q => pushOne(fallbackLessonId, q));
    } else if (data && typeof data === 'object') {
      if (data.lessonId && Array.isArray(data.questions)) {
        data.questions.forEach(q => pushOne(data.lessonId, q));
      } else {
        Object.entries(data).forEach(([k, v]) => {
          if (Array.isArray(v)) v.forEach(q => pushOne(k, q));
        });
      }
    }
    if (!added) throw new Error('Không tìm thấy câu hỏi hợp lệ (mỗi câu cần có thuộc tính "type" và "q").');
    saveJ(LS_CUSTOM_Q, customMap);
    hydrateCustomQuestions();
    return { added, lessons: [...touchedLessons] };
  }

  function renderJsonPanel(container) {
    const lessons = (window.XSCI9 && window.XSCI9.ALL_LESSONS) || [];
    const curLs = window.XSCI9 && window.XSCI9.getActiveLesson ? window.XSCI9.getActiveLesson() : lessons[0];
    const customMap = loadJ(LS_CUSTOM_Q, {});
    const customTotal = Object.values(customMap).reduce((s, a) => s + (Array.isArray(a) ? a.length : 0), 0);
    const allTotal = Object.values((window.XSCI9 && window.XSCI9.QUESTIONS) || {}).reduce((s, a) => s + (Array.isArray(a) ? a.length : 0), 0);

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
        <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
          <div class="font-black text-sm text-slate-900">📥 Nạp Bộ câu hỏi / Đề thi định dạng JSON</div>
          <div class="flex flex-wrap items-center gap-2">
            <label class="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold cursor-pointer shadow-sm">
              📂 Chọn tệp .json từ máy
              <input id="js-file" type="file" accept=".json,application/json" class="hidden" />
            </label>
            <select id="js-target" class="flex-1 min-w-[180px] p-2 rounded-xl border font-bold">
              ${lessons.map(l => `<option value="${l.id}" ${curLs && l.id===curLs.id?'selected':''}>Bài mặc định: ${esc(l.title)}</option>`).join('')}
            </select>
          </div>
          <textarea id="js-txt" rows="8" placeholder="Hoặc dán trực tiếp nội dung JSON vào đây (hỗ trợ dạng { &quot;b02&quot;: [...] } hoặc mảng câu hỏi [...] )..." class="w-full p-3 rounded-xl border border-slate-300 font-mono text-[11px]"></textarea>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button id="js-fill-sample" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-extrabold text-slate-700">📋 Dán JSON mẫu 4 dạng</button>
            <button id="js-import" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black shadow-sm">✅ Nạp vào Ngân hàng ngay</button>
          </div>
          <div id="js-msg" class="hidden p-2.5 rounded-xl font-bold"></div>
        </div>

        <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm">
          <div class="font-black text-sm text-slate-900">📤 Xuất dữ liệu &amp; Thống kê bộ nhớ</div>
          <div class="grid grid-cols-2 gap-2">
            <div class="p-3 rounded-xl bg-blue-50 border border-blue-200"><div class="text-[10px] font-bold text-slate-500">Tổng câu trong RAM</div><div class="text-lg font-black text-blue-900">${allTotal}</div></div>
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[10px] font-bold text-slate-500">Câu JSON tự nạp</div><div class="text-lg font-black text-emerald-900">${customTotal}</div></div>
          </div>
          <div class="space-y-2">
            <button id="js-dl-tpl" class="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-left">📄 Tải tệp mẫu JSON chuẩn 4 dạng (.json)</button>
            <button id="js-dl-all" class="w-full py-2 px-3 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100 text-blue-900 font-extrabold text-left">⬇️ Xuất toàn bộ ngân hàng đã nạp (.json)</button>
            <button id="js-dl-wrong" class="w-full py-2 px-3 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100 text-amber-950 font-extrabold text-left">⬇️ Xuất Kho câu làm sai (${getWrongBank().length} câu)</button>
            ${customTotal > 0 ? `<button id="js-clear" class="w-full py-2 px-3 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-800 font-extrabold text-left">🗑 Xóa toàn bộ câu JSON tự nạp (${customTotal})</button>` : ''}
          </div>
        </div>
      </div>`;

    const msgEl = container.querySelector('#js-msg');
    const showMsg = (ok, txt) => {
      msgEl.className = `p-2.5 rounded-xl font-bold ${ok ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-rose-50 border border-rose-200 text-rose-800'}`;
      msgEl.textContent = txt;
    };

    container.querySelector('#js-fill-sample').addEventListener('click', () => {
      container.querySelector('#js-txt').value = JSON.stringify(SAMPLE_JSON, null, 2);
    });
    container.querySelector('#js-file').addEventListener('change', e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { container.querySelector('#js-txt').value = String(r.result || ''); toast(`📂 Đã đọc tệp ${f.name}`); };
      r.readAsText(f, 'utf-8');
    });
    container.querySelector('#js-import').addEventListener('click', () => {
      try {
        const res = importJsonPayload(container.querySelector('#js-txt').value, container.querySelector('#js-target').value);
        toast(`✅ Đã nạp ${res.added} câu hỏi vào ${res.lessons.length} bài!`);
        renderJsonPanel(container);
      } catch (err) {
        showMsg(false, '⚠️ Lỗi JSON: ' + err.message);
      }
    });
    container.querySelector('#js-dl-tpl').addEventListener('click', () => downloadJsonFile('xsci9-mau-cau-hoi-4-dang.json', SAMPLE_JSON));
    container.querySelector('#js-dl-all').addEventListener('click', () => downloadJsonFile('xsci9-ngan-hang-cau-hoi.json', (window.XSCI9 && window.XSCI9.QUESTIONS) || {}));
    container.querySelector('#js-dl-wrong').addEventListener('click', () => downloadJsonFile('xsci9-kho-cau-lam-sai.json', getWrongBank()));
    const clr = container.querySelector('#js-clear');
    if (clr) clr.addEventListener('click', () => {
      if (!window.confirm('Xóa toàn bộ câu hỏi JSON tự nạp khỏi bộ nhớ trình duyệt?')) return;
      saveJ(LS_CUSTOM_Q, {});
      toast('🗑 Đã xóa dữ liệu JSON tự nạp (tải lại trang để làm sạch RAM).');
      renderJsonPanel(container);
    });
  }

  // Đăng ký tương thích kép với index.html, exam-drawer.js & exam-room.js
  const API = {
    openPrintDialog, buildPrintHtml, executePrint,
    renderWrongBank, renderJsonPanel,
    importJsonPayload, hydrateCustomQuestions
  };

  if (window.XSCI9) {
    if (typeof window.XSCI9.registerExamTools === 'function') window.XSCI9.registerExamTools(API);
    window.XSCI9.EXAM_TOOLS = API;
    window.XSCI9.examTools = API;
    hydrateCustomQuestions();
  }
})();
