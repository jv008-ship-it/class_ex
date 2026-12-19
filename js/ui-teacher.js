// 꿈나무 반 금융경제교실 - 교사용(관리자) 대시보드

window.KKUM_TEACHER_UI = {
  render(activeTab) {
    const state = window.KKUM_STORE.getState();
    const pendingCount = state.students.filter((s) => s.roleStatus === 'pending').length;

    const navItems = [
      { id: 'overview', label: '📊 학급 현황' },
      { id: 'roles', label: `📋 1인 1역 관리 ${pendingCount > 0 ? `<span class="nav-dot">${pendingCount}</span>` : ''}` },
      { id: 'shop', label: '🛍️ 상점 관리' },
      { id: 'settings', label: '⚙️ 학급 설정' }
    ];

    let bodyHtml = '';
    if (activeTab === 'overview') bodyHtml = this.renderOverview(state);
    else if (activeTab === 'roles') bodyHtml = this.renderRoles(state);
    else if (activeTab === 'shop') bodyHtml = this.renderShopManage(state);
    else if (activeTab === 'settings') bodyHtml = this.renderSettings(state);

    return `
      <div class="shell">
        <header class="topbar teacher-topbar">
          <div class="brand">
            <span class="brand-badge">🌱 ${state.className}</span>
            <h1>선생님 관리실</h1>
          </div>
          <div class="topbar-right">
            <div class="pill-stat">학생 <strong>${state.students.length}</strong>명</div>
            <div class="pill-stat">승인 대기 <strong>${pendingCount}</strong>건</div>
            <button class="btn btn-ghost btn-sm" id="btn-logout">나가기</button>
          </div>
        </header>

        <nav class="tab-nav">
          ${navItems.map((t) => `
            <button class="tab-btn ${activeTab === t.id ? 'active' : ''}" data-teacher-tab="${t.id}">
              ${t.label}
            </button>
          `).join('')}
        </nav>

        <main class="main-content">
          ${bodyHtml}
        </main>
      </div>
    `;
  },

  renderOverview(state) {
    const totalKkum = state.students.reduce((sum, s) => sum + s.kkum, 0);
    const totalHarvest = state.students.reduce((sum, s) => sum + (s.harvestCount || 0), 0);
    const doneToday = state.students.filter((s) => s.roleStatus === 'approved_today').length;

    const rows = state.students.map((stu) => {
      const lv = window.KKUM_STORE.getLevelInfo(stu.exp);
      const role = window.KKUM_STORE.getRoleById(stu.roleId);
      let roleStatusTag = '<span class="badge badge-wait">미완료</span>';
      if (stu.roleStatus === 'pending') roleStatusTag = '<span class="badge badge-pending">승인대기</span>';
      if (stu.roleStatus === 'approved_today') roleStatusTag = '<span class="badge badge-done">지급완료</span>';

      return `
        <tr>
          <td>
            <div class="stu-cell">
              ${window.KKUM_SVG.renderAvatar(stu.equipped, 42)}
              <div>
                <strong>${stu.name}</strong>
                <div class="muted sm-txt">수확 ${stu.harvestCount || 0}회</div>
              </div>
            </div>
          </td>
          <td>${lv.current.icon} Lv.${lv.current.level} <span class="muted sm-txt">(${stu.exp} EXP)</span></td>
          <td><strong>${stu.kkum.toLocaleString()} 꿈</strong></td>
          <td>${role ? `${role.icon} ${role.name}` : '<span class="muted">미배정</span>'} ${roleStatusTag}</td>
          <td>
            <div class="btn-row">
              <button class="btn btn-primary btn-xs" data-open-adjust="${stu.id}">꿈·EXP 지급/차감</button>
              <button class="btn btn-ghost btn-xs" data-view-tx="${stu.id}">통장</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    return `
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-label">총 학생 수</div>
          <div class="stat-val">${state.students.length}명</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">학급 총 유통 화폐</div>
          <div class="stat-val">${totalKkum.toLocaleString()} 꿈</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">오늘 1인 1역 완료</div>
          <div class="stat-val">${doneToday} / ${state.students.length}명</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">총 과일 수확 횟수</div>
          <div class="stat-val">${totalHarvest}회 🍎</div>
        </div>
      </div>

      <section class="card" style="margin-top:16px;">
        <div class="card-head">
          <h2>👩‍🏫 학생별 현황</h2>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>학생</th>
                <th>레벨 (EXP)</th>
                <th>보유 꿈</th>
                <th>1인 1역</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
    `;
  },

  renderRoles(state) {
    const pendingStudents = state.students.filter((s) => s.roleStatus === 'pending');

    const pendingHtml = pendingStudents.length === 0
      ? '<p class="muted">현재 승인 대기 중인 역할 완료 신청이 없습니다.</p>'
      : `
        <div class="pending-list">
          ${pendingStudents.map((stu) => {
            const role = window.KKUM_STORE.getRoleById(stu.roleId);
            return `
              <div class="pending-item">
                <div>
                  <strong>${stu.name}</strong> · ${role ? `${role.icon} ${role.name} (+${role.kkum}꿈, +${role.exp}EXP)` : ''}
                </div>
                <button class="btn btn-primary btn-sm" data-approve-role="${stu.id}">✅ 승인 및 지급</button>
              </div>
            `;
          }).join('')}
        </div>
      `;

    const assignRows = state.students.map((stu) => `
      <tr>
        <td><strong>${stu.name}</strong></td>
        <td>
          <select class="input-sm" data-assign-role="${stu.id}">
            <option value="">-- 역할 미배정 --</option>
            ${state.roles.map((r) => `
              <option value="${r.id}" ${stu.roleId === r.id ? 'selected' : ''}>${r.icon} ${r.name} (+${r.kkum}꿈)</option>
            `).join('')}
          </select>
        </td>
        <td>
          ${stu.roleStatus === 'approved_today'
            ? '<span class="badge badge-done">지급완료</span>'
            : `<button class="btn btn-secondary btn-xs" data-approve-role="${stu.id}">바로 보상 지급</button>`
          }
        </td>
      </tr>
    `).join('');

    const roleListHtml = state.roles.map((r) => `
      <div class="role-manage-item">
        <div>
          <strong>${r.icon} ${r.name}</strong>
          <span class="tag tag-kkum">+${r.kkum} 꿈</span>
          <span class="tag tag-exp">+${r.exp} EXP</span>
          <div class="muted sm-txt">${r.desc}</div>
        </div>
        <button class="btn btn-ghost btn-xs txt-minus" data-delete-role="${r.id}">삭제</button>
      </div>
    `).join('');

    return `
      <section class="card">
        <div class="card-head">
          <h2>⏳ 승인 대기 중인 1인 1역 (${pendingStudents.length}건)</h2>
          <div class="btn-row">
            ${pendingStudents.length > 0 ? '<button class="btn btn-primary btn-sm" id="btn-approve-all">모두 승인하기</button>' : ''}
            <button class="btn btn-gold btn-sm" id="btn-pay-all-roles">💰 전체 학생 일괄 지급</button>
            <button class="btn btn-ghost btn-sm" id="btn-reset-daily-roles">🔄 오늘 완료 상태 초기화</button>
          </div>
        </div>
        ${pendingHtml}
      </section>

      <div class="grid-2" style="margin-top:16px;">
        <section class="card">
          <h3>👥 학생별 역할 배정</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>학생</th><th>배정 역할</th><th>즉시 지급</th></tr>
              </thead>
              <tbody>${assignRows}</tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <h3>📝 1인 1역 목록 관리</h3>
          <form id="form-add-role" class="inline-form">
            <input type="text" id="new-role-icon" class="input-sm" value="⭐" style="width:54px;text-align:center;" title="이모지" />
            <input type="text" id="new-role-name" class="input-sm" placeholder="새 역할 이름 (예: 창문 열기)" required />
            <input type="number" id="new-role-kkum" class="input-sm" value="30" min="5" style="width:80px;" title="보상 꿈" />
            <input type="number" id="new-role-exp" class="input-sm" value="25" min="5" style="width:80px;" title="보상 EXP" />
            <button type="submit" class="btn btn-primary btn-sm">추가</button>
          </form>
          <div class="stack" style="margin-top:12px;">
            ${roleListHtml}
          </div>
        </section>
      </div>
    `;
  },

  renderShopManage(state) {
    const rows = state.shopItems
      .filter((i) => !(i.price === 0 && i.defaultOwned))
      .map((item) => `
        <tr>
          <td>${item.emoji} <strong>${item.name}</strong></td>
          <td><span class="badge">${item.category}</span></td>
          <td><input type="number" class="input-sm" id="shop-price-${item.id}" value="${item.price}" min="0" style="width:85px;" /> 꿈</td>
          <td>Lv.<input type="number" class="input-sm" id="shop-lv-${item.id}" value="${item.minLevel || 1}" min="1" max="6" style="width:60px;" /></td>
          <td><button class="btn btn-secondary btn-xs" data-save-shop="${item.id}">저장</button></td>
        </tr>
      `).join('');

    return `
      <section class="card">
        <div class="card-head">
          <h2>🛍️ 상점 가격 및 레벨 조건 관리</h2>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>아이템</th><th>분류</th><th>가격 (꿈)</th><th>필요 레벨</th><th>저장</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
    `;
  },

  renderSettings(state) {
    const stuRows = state.students.map((s) => `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td>PIN: <code>${s.pin}</code></td>
        <td>
          <div class="btn-row">
            <button class="btn btn-ghost btn-xs" data-reset-pin="${s.id}">PIN 1234 초기화</button>
            <button class="btn btn-ghost btn-xs txt-minus" data-remove-stu="${s.id}">삭제</button>
          </div>
        </td>
      </tr>
    `).join('');

    return `
      <div class="grid-2">
        <section class="card">
          <h3>👦👧 학생 명단 추가/관리</h3>
          <form id="form-add-student" class="inline-form">
            <input type="text" id="new-stu-name" class="input-sm" placeholder="학생 이름" required />
            <input type="number" id="new-stu-kkum" class="input-sm" value="100" min="0" style="width:90px;" title="초기 꿈" />
            <input type="text" id="new-stu-pin" class="input-sm" value="1234" maxlength="4" style="width:75px;" title="4자리 PIN" />
            <button type="submit" class="btn btn-primary btn-sm">학생 추가</button>
          </form>
          <div class="table-wrap" style="margin-top:12px;">
            <table class="data-table">
              <thead><tr><th>이름</th><th>비밀번호</th><th>관리</th></tr></thead>
              <tbody>${stuRows}</tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <h3>🔐 학급 코드 및 데이터 백업</h3>
          <form id="form-class-settings" class="stack">
            <label class="field">
              <span>학급 초대 코드 (학생 로그인용)</span>
              <input type="text" id="set-class-code" class="input" value="${state.classCode}" required />
            </label>
            <label class="field">
              <span>선생님 비밀번호</span>
              <input type="text" id="set-teacher-pin" class="input" value="${state.teacherPin}" required />
            </label>
            <button type="submit" class="btn btn-primary">설정 저장</button>
          </form>

          <hr class="divider" />
          <h4>💾 데이터 백업 / 복원</h4>
          <p class="muted sm-txt">현재 브라우저에 저장된 학급 데이터를 파일로 내보내거나 불러올 수 있어요.</p>
          <div class="btn-row" style="margin-top:8px;">
            <button class="btn btn-secondary btn-sm" id="btn-export-json">📥 백업 파일 다운로드</button>
            <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
              📤 백업 불러오기
              <input type="file" id="input-import-json" accept=".json" style="display:none;" />
            </label>
            <button class="btn btn-ghost btn-sm txt-minus" id="btn-reset-demo">초기 예시 데이터로 되돌리기</button>
          </div>
        </section>
      </div>
    `;
  }
};
