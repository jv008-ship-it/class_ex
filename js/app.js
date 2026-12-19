// 꿈나무 반 금융경제교실 - 메인 애플리케이션 & 라우터/이벤트 핸들러

(function () {
  const appEl = document.getElementById('app');
  const toastContainer = document.getElementById('toast-container');
  const modalRoot = document.getElementById('modal-root');

  let session = {
    role: null, // 'student' | 'teacher' | null
    studentId: null,
    loginMode: 'student', // 'student' | 'teacher'
    studentTab: 'home',
    teacherTab: 'overview'
  };

  function showToast(msg, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.classList.add('hide');
      setTimeout(() => el.remove(), 300);
    }, 2800);
  }

  function showModal(html) {
    modalRoot.innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><div class="modal-box">${html}</div></div>`;
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });
  }

  function closeModal() {
    modalRoot.innerHTML = '';
  }

  function celebrateLevelUp(levelUp) {
    if (!levelUp) return;
    showModal(`
      <div class="center">
        <div style="font-size:56px;">🎉${levelUp.newLevel.icon}🎉</div>
        <h2>레벨 업 축하해요!</h2>
        <p style="font-size:18px;margin:8px 0;"><strong>Lv.${levelUp.newLevel.level} ${levelUp.newLevel.title}</strong>(이)가 되었어요!</p>
        ${levelUp.bonusKkum > 0 ? `<div class="pill-stat kkum-pill" style="display:inline-flex;margin:8px 0;">축하 보너스 +${levelUp.bonusKkum} 꿈!</div>` : ''}
        <div style="margin-top:16px;">
          <button class="btn btn-primary" id="btn-close-modal">신난다! 확인</button>
        </div>
      </div>
    `);
    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
  }

  function renderLogin() {
    const state = window.KKUM_STORE.getState();
    const isStudent = session.loginMode === 'student';

    return `
      <div class="login-wrap">
        <div class="login-card">
          <div class="login-header">
            <div class="login-logo">🌱🍓</div>
            <h1>꿈나무 반 금융경제교실</h1>
            <p class="muted">1인 1역으로 꿈을 모으고, 내 캐릭터와 과일 농장을 키워보세요!</p>
          </div>

          <div class="sub-tabs center" style="justify-content:center;">
            <button class="sub-tab ${isStudent ? 'active' : ''}" data-login-mode="student">👦👧 학생 로그인</button>
            <button class="sub-tab ${!isStudent ? 'active' : ''}" data-login-mode="teacher">👩‍🏫 선생님 로그인</button>
          </div>

          ${isStudent ? `
            <form id="form-student-login" class="stack">
              <label class="field">
                <span>학급 코드</span>
                <input type="text" id="login-class-code" class="input" value="${state.classCode}" required />
              </label>
              <label class="field">
                <span>내 이름 선택</span>
                <select id="login-student-id" class="input" required>
                  ${state.students.map((s) => `<option value="${s.id}">${s.number ? s.number + '번 ' : ''}${s.name}</option>`).join('')}
                </select>
              </label>
              <label class="field">
                <span>비밀번호 4자리 (PIN)</span>
                <input type="password" id="login-student-pin" class="input" maxlength="4" value="1234" placeholder="기본: 1234" required />
              </label>
              <button type="submit" class="btn btn-primary btn-lg">꿈나무 반 입장하기! 🚀</button>
              <p class="muted sm-txt center">예시 학생 초기 PIN은 <code>1234</code>예요.</p>
            </form>
          ` : `
            <form id="form-teacher-login" class="stack">
              <label class="field">
                <span>선생님 비밀번호</span>
                <input type="password" id="login-teacher-pin" class="input" value="1234" placeholder="기본: 1234" required />
              </label>
              <button type="submit" class="btn btn-primary btn-lg">선생님 관리실 들어가기 🔑</button>
              <p class="muted sm-txt center">초기 선생님 비밀번호는 <code>1234</code>예요. (설정에서 변경 가능)</p>
            </form>
          `}
        </div>
      </div>
    `;
  }

  function render() {
    if (!session.role) {
      appEl.innerHTML = renderLogin();
      bindLoginEvents();
      return;
    }

    if (session.role === 'student') {
      const stu = window.KKUM_STORE.getStudentById(session.studentId);
      if (!stu) {
        session.role = null;
        render();
        return;
      }
      appEl.innerHTML = window.KKUM_STUDENT_UI.render(stu, session.studentTab);
      bindStudentEvents(stu);
      return;
    }

    if (session.role === 'teacher') {
      appEl.innerHTML = window.KKUM_TEACHER_UI.render(session.teacherTab);
      bindTeacherEvents();
    }
  }

  function bindLoginEvents() {
    appEl.querySelectorAll('[data-login-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.loginMode = btn.dataset.loginMode;
        render();
      });
    });

    const stuForm = document.getElementById('form-student-login');
    if (stuForm) {
      stuForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const state = window.KKUM_STORE.getState();
        const code = document.getElementById('login-class-code').value.trim();
        const stuId = document.getElementById('login-student-id').value;
        const pin = document.getElementById('login-student-pin').value.trim();
        if (code !== state.classCode) {
          showToast('학급 코드가 맞지 않아요!', 'error');
          return;
        }
        const stu = window.KKUM_STORE.getStudentById(stuId);
        if (!stu || stu.pin !== pin) {
          showToast('비밀번호(PIN)를 다시 확인해 주세요!', 'error');
          return;
        }
        session.role = 'student';
        session.studentId = stu.id;
        session.studentTab = 'home';
        window.KKUM_STUDENT_UI.previewEquipped = null;
        showToast(`${stu.name} 학생, 어서 와요! 🌱`, 'success');
        render();
      });
    }

    const tchForm = document.getElementById('form-teacher-login');
    if (tchForm) {
      tchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const state = window.KKUM_STORE.getState();
        const pin = document.getElementById('login-teacher-pin').value.trim();
        if (pin !== state.teacherPin) {
          showToast('선생님 비밀번호가 틀렸어요!', 'error');
          return;
        }
        session.role = 'teacher';
        session.teacherTab = 'overview';
        showToast('선생님, 환영합니다! 👩‍🏫', 'success');
        render();
      });
    }
  }

  function bindStudentEvents(stu) {
    document.getElementById('btn-logout').addEventListener('click', () => {
      session.role = null;
      session.studentId = null;
      render();
    });

    appEl.querySelectorAll('[data-student-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.studentTab = btn.dataset.studentTab;
        window.KKUM_STUDENT_UI.previewEquipped = null;
        render();
      });
    });

    const submitRoleBtn = document.getElementById('btn-submit-role');
    if (submitRoleBtn) {
      submitRoleBtn.addEventListener('click', () => {
        const res = window.KKUM_STORE.submitRoleComplete(stu.id);
        showToast(res.msg, res.ok ? 'success' : 'error');
        render();
      });
    }

    // 농장 이벤트
    appEl.querySelectorAll('[data-select-plot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KKUM_STUDENT_UI.selectedPlotIndex = Number(btn.dataset.selectPlot);
        render();
      });
    });

    appEl.querySelectorAll('[data-plant-seed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = window.KKUM_STORE.plantSeed(stu.id, window.KKUM_STUDENT_UI.selectedPlotIndex, btn.dataset.plantSeed);
        showToast(res.msg, res.ok ? 'success' : 'error');
        render();
      });
    });

    appEl.querySelectorAll('[data-care-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = window.KKUM_STORE.carePlot(stu.id, window.KKUM_STUDENT_UI.selectedPlotIndex, btn.dataset.careItem);
        showToast(res.msg, res.ok ? 'success' : 'error');
        render();
        if (res.levelUp) celebrateLevelUp(res.levelUp);
      });
    });

    const harvestBtn = document.getElementById('btn-harvest-plot');
    if (harvestBtn) {
      harvestBtn.addEventListener('click', () => {
        const res = window.KKUM_STORE.harvestPlot(stu.id, window.KKUM_STUDENT_UI.selectedPlotIndex);
        if (res.ok) {
          showToast(`${res.emoji} ${res.cropName} 수확! +${res.rewardKkum} 꿈, +${res.rewardExp} EXP!`, 'success');
          render();
          if (res.levelUp) celebrateLevelUp(res.levelUp);
        } else {
          showToast(res.msg, 'error');
        }
      });
    }

    appEl.querySelectorAll('[data-toggle-decor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KKUM_STORE.toggleFarmDecor(stu.id, btn.dataset.toggleDecor);
        render();
      });
    });

    // 상점 이벤트
    appEl.querySelectorAll('[data-shop-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KKUM_STUDENT_UI.shopCategory = btn.dataset.shopCat;
        render();
      });
    });

    appEl.querySelectorAll('[data-preview-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = window.KKUM_STORE.getItemById(btn.dataset.previewItem);
        if (item) {
          const base = window.KKUM_STUDENT_UI.previewEquipped || { ...stu.equipped };
          base[item.slot] = item.id;
          window.KKUM_STUDENT_UI.previewEquipped = base;
          render();
        }
      });
    });

    const resetPreviewBtn = document.getElementById('btn-reset-preview');
    if (resetPreviewBtn) {
      resetPreviewBtn.addEventListener('click', () => {
        window.KKUM_STUDENT_UI.previewEquipped = null;
        render();
      });
    }

    appEl.querySelectorAll('[data-buy-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = window.KKUM_STORE.buyItem(stu.id, btn.dataset.buyItem, 1);
        showToast(res.msg, res.ok ? 'success' : 'error');
        if (res.ok) window.KKUM_STUDENT_UI.previewEquipped = null;
        render();
      });
    });

    // 옷장 이벤트
    appEl.querySelectorAll('[data-closet-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KKUM_STUDENT_UI.closetSlot = btn.dataset.closetSlot;
        render();
      });
    });

    appEl.querySelectorAll('[data-equip-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KKUM_STORE.equipAvatarItem(stu.id, btn.dataset.equipItem);
        showToast('캐릭터를 멋지게 갈아입혔어요! ✨', 'success');
        render();
      });
    });
  }

  function bindTeacherEvents() {
    document.getElementById('btn-logout').addEventListener('click', () => {
      session.role = null;
      render();
    });

    appEl.querySelectorAll('[data-teacher-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.teacherTab = btn.dataset.teacherTab;
        render();
      });
    });

    // 꿈·EXP 수동 지급/차감 모달
    appEl.querySelectorAll('[data-open-adjust]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stu = window.KKUM_STORE.getStudentById(btn.dataset.openAdjust);
        if (!stu) return;
        showModal(`
          <h3>💰 ${stu.name} 학생 꿈·EXP 지급/차감</h3>
          <p class="muted sm-txt">현재 보유: ${stu.kkum.toLocaleString()} 꿈 / ${stu.exp} EXP</p>
          <form id="form-adjust-kkum" class="stack" style="margin-top:12px;">
            <label class="field">
              <span>꿈 변동 (차감은 - 입력, 예: 50 또는 -20)</span>
              <input type="number" id="adj-kkum" class="input" value="30" required />
            </label>
            <label class="field">
              <span>경험치(EXP) 지급</span>
              <input type="number" id="adj-exp" class="input" value="20" min="0" required />
            </label>
            <label class="field">
              <span>사유</span>
              <input type="text" id="adj-reason" class="input" placeholder="예: 발표를 열심히 함" required />
            </label>
            <div class="btn-row" style="justify-content:flex-end;">
              <button type="button" class="btn btn-ghost" id="btn-cancel-modal">취소</button>
              <button type="submit" class="btn btn-primary">적용하기</button>
            </div>
          </form>
        `);
        document.getElementById('btn-cancel-modal').addEventListener('click', closeModal);
        document.getElementById('form-adjust-kkum').addEventListener('submit', (e) => {
          e.preventDefault();
          const amt = Number(document.getElementById('adj-kkum').value) || 0;
          const exp = Number(document.getElementById('adj-exp').value) || 0;
          const reason = document.getElementById('adj-reason').value.trim();
          window.KKUM_STORE.adjustStudentKkum(stu.id, amt, exp, reason);
          closeModal();
          showToast(`${stu.name} 학생에게 반영되었습니다.`, 'success');
          render();
        });
      });
    });

    // 학생 통장 조회 모달
    appEl.querySelectorAll('[data-view-tx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stu = window.KKUM_STORE.getStudentById(btn.dataset.viewTx);
        if (!stu) return;
        const rows = stu.transactions.slice(0, 15).map((tx) => `
          <tr>
            <td class="muted sm-txt">${tx.date}</td>
            <td>${tx.reason}</td>
            <td class="${tx.amount >= 0 ? 'txt-plus' : 'txt-minus'}">${tx.amount >= 0 ? '+' : ''}${tx.amount}</td>
            <td>${tx.balance}</td>
          </tr>
        `).join('');
        showModal(`
          <h3>📒 ${stu.name} 학생 통장 내역</h3>
          <div class="table-wrap" style="max-height:320px;overflow:auto;margin:12px 0;">
            <table class="data-table">
              <thead><tr><th>날짜</th><th>사유</th><th>금액</th><th>잔액</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <div class="center"><button class="btn btn-primary btn-sm" id="btn-close-tx">닫기</button></div>
        `);
        document.getElementById('btn-close-tx').addEventListener('click', closeModal);
      });
    });

    // 1인 1역 관리
    appEl.querySelectorAll('[data-approve-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = window.KKUM_STORE.approveRole(btn.dataset.approveRole);
        if (res.ok) {
          showToast(`${res.student.name} 학생에게 +${res.role.kkum}꿈 지급 완료!`, 'success');
          render();
        }
      });
    });

    const approveAllBtn = document.getElementById('btn-approve-all');
    if (approveAllBtn) {
      approveAllBtn.addEventListener('click', () => {
        const res = window.KKUM_STORE.approveAllPendingRoles();
        showToast(`${res.count}건의 1인 1역을 모두 승인했습니다!`, 'success');
        render();
      });
    }

    const payAllBtn = document.getElementById('btn-pay-all-roles');
    if (payAllBtn) {
      payAllBtn.addEventListener('click', () => {
        const res = window.KKUM_STORE.payAllRolesBatch();
        showToast(`전체 ${res.count}명에게 1인 1역 보상을 일괄 지급했습니다! 💰`, 'success');
        render();
      });
    }

    const resetDailyBtn = document.getElementById('btn-reset-daily-roles');
    if (resetDailyBtn) {
      resetDailyBtn.addEventListener('click', () => {
        window.KKUM_STORE.resetDailyRoleStatus();
        showToast('오늘의 역할 완료 상태를 초기화했습니다.', 'info');
        render();
      });
    }

    appEl.querySelectorAll('[data-assign-role]').forEach((sel) => {
      sel.addEventListener('change', () => {
        window.KKUM_STORE.assignRole(sel.dataset.assignRole, sel.value);
        showToast('역할이 변경되었습니다.', 'success');
        render();
      });
    });

    const addRoleForm = document.getElementById('form-add-role');
    if (addRoleForm) {
      addRoleForm.addEventListener('submit', (e) => {
        e.preventDefault();
        window.KKUM_STORE.addRole({
          icon: document.getElementById('new-role-icon').value.trim() || '⭐',
          name: document.getElementById('new-role-name').value.trim(),
          kkum: document.getElementById('new-role-kkum').value,
          exp: document.getElementById('new-role-exp').value,
          desc: '꿈나무 반 1인 1역 활동이에요.'
        });
        showToast('새 역할이 추가되었습니다!', 'success');
        render();
      });
    }

    appEl.querySelectorAll('[data-delete-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KKUM_STORE.deleteRole(btn.dataset.deleteRole);
        showToast('역할이 삭제되었습니다.', 'info');
        render();
      });
    });

    // 상점 관리
    appEl.querySelectorAll('[data-save-shop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.saveShop;
        const price = document.getElementById(`shop-price-${id}`).value;
        const minLv = document.getElementById(`shop-lv-${id}`).value;
        window.KKUM_STORE.updateShopItem(id, price, minLv);
        showToast('상점 아이템 설정을 저장했습니다.', 'success');
      });
    });

    // 학급 설정
    const addStuForm = document.getElementById('form-add-student');
    if (addStuForm) {
      addStuForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('new-stu-name').value.trim();
        const kkum = document.getElementById('new-stu-kkum').value;
        const pin = document.getElementById('new-stu-pin').value.trim();
        window.KKUM_STORE.addStudent(name, kkum, pin);
        showToast(`${name} 학생이 등록되었습니다!`, 'success');
        render();
      });
    }

    appEl.querySelectorAll('[data-reset-pin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.KKUM_STORE.resetStudentPin(btn.dataset.resetPin, '1234');
        showToast('비밀번호가 1234로 초기화되었습니다.', 'info');
        render();
      });
    });

    appEl.querySelectorAll('[data-remove-stu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (confirm('정말 이 학생을 명단에서 삭제할까요?')) {
          window.KKUM_STORE.removeStudent(btn.dataset.removeStu);
          showToast('학생이 삭제되었습니다.', 'info');
          render();
        }
      });
    });

    const settingsForm = document.getElementById('form-class-settings');
    if (settingsForm) {
      settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('set-class-code').value;
        const pin = document.getElementById('set-teacher-pin').value;
        window.KKUM_STORE.updateClassSettings(code, pin);
        showToast('학급 설정이 저장되었습니다.', 'success');
      });
    }

    const exportBtn = document.getElementById('btn-export-json');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const blob = new Blob([window.KKUM_STORE.exportBackupJson()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `꿈나무반_백업_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    const importInput = document.getElementById('input-import-json');
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (window.KKUM_STORE.importBackupJson(reader.result)) {
            showToast('백업 데이터를 성공적으로 불러왔습니다!', 'success');
            render();
          } else {
            showToast('올바른 백업 파일이 아닙니다.', 'error');
          }
        };
        reader.readAsText(file);
      });
    }

    const resetDemoBtn = document.getElementById('btn-reset-demo');
    if (resetDemoBtn) {
      resetDemoBtn.addEventListener('click', () => {
        if (confirm('모든 데이터를 초기 예시 상태로 되돌릴까요?')) {
          window.KKUM_STORE.resetToDemo();
          showToast('초기 예시 데이터로 복원되었습니다.', 'info');
          render();
        }
      });
    }
  }

  render();
})();
