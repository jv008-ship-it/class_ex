// 꿈나무 반 금융경제교실 - 학생용 화면 (홈 / 내 농장 / 내 통장 / 꿈 상점 / 옷장)

window.KKUM_STUDENT_UI = {
  shopCategory: 'all',
  previewEquipped: null,
  closetSlot: 'hair',
  selectedPlotIndex: 0,

  render(student, activeTab, appActions) {
    const levelInfo = window.KKUM_STORE.getLevelInfo(student.exp);
    const role = window.KKUM_STORE.getRoleById(student.roleId);

    const navItems = [
      { id: 'home', label: '🏠 홈' },
      { id: 'farm', label: '🍓 내 농장' },
      { id: 'bank', label: '📒 내 통장' },
      { id: 'shop', label: '🛍️ 꿈 상점' },
      { id: 'closet', label: '👕 옷장' }
    ];

    let bodyHtml = '';
    if (activeTab === 'home') bodyHtml = this.renderHome(student, levelInfo, role);
    else if (activeTab === 'farm') bodyHtml = this.renderFarm(student);
    else if (activeTab === 'bank') bodyHtml = this.renderBank(student);
    else if (activeTab === 'shop') bodyHtml = this.renderShop(student, levelInfo);
    else if (activeTab === 'closet') bodyHtml = this.renderCloset(student);

    return `
      <div class="shell">
        <header class="topbar">
          <div class="brand">
            <span class="brand-badge">🌱 꿈나무 반</span>
            <h1>금융경제교실</h1>
          </div>
          <div class="topbar-right">
            <div class="pill-stat kkum-pill">✨ <strong>${student.kkum.toLocaleString()}</strong> 꿈</div>
            <div class="pill-stat lv-pill">${levelInfo.current.icon} Lv.${levelInfo.current.level} ${levelInfo.current.title}</div>
            <button class="btn btn-ghost btn-sm" id="btn-logout">나가기</button>
          </div>
        </header>

        <nav class="tab-nav">
          ${navItems.map((t) => `
            <button class="tab-btn ${activeTab === t.id ? 'active' : ''}" data-student-tab="${t.id}">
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

  renderHome(student, levelInfo, role) {
    const readyCount = student.plots.filter((p) => p.cropItemId && p.progress >= p.needCare).length;
    const plantedCount = student.plots.filter((p) => p.cropItemId).length;

    let roleActionHtml = '<p class="muted">아직 배정된 1인 1역이 없어요.</p>';
    if (role) {
      let statusBadge = '';
      let actionBtn = '';
      if (student.roleStatus === 'idle') {
        statusBadge = '<span class="badge badge-wait">오늘 미완료</span>';
        actionBtn = `<button class="btn btn-primary" id="btn-submit-role">✅ 역할 다 했어요!</button>`;
      } else if (student.roleStatus === 'pending') {
        statusBadge = '<span class="badge badge-pending">선생님 확인 중</span>';
        actionBtn = `<button class="btn btn-disabled" disabled>⏳ 선생님 승인 기다리는 중</button>`;
      } else {
        statusBadge = '<span class="badge badge-done">오늘 보상 완료!</span>';
        actionBtn = `<button class="btn btn-disabled" disabled>🎉 오늘 보상 받기 완료</button>`;
      }

      roleActionHtml = `
        <div class="role-card-inner">
          <div class="role-icon-lg">${role.icon}</div>
          <div class="role-info">
            <div class="role-title-row">
              <h3>${role.name}</h3>
              ${statusBadge}
            </div>
            <p class="muted">${role.desc}</p>
            <div class="reward-tags">
              <span class="tag tag-kkum">+${role.kkum} 꿈</span>
              <span class="tag tag-exp">+${role.exp} EXP</span>
              <span class="tag tag-cycle">${role.cycle}</span>
            </div>
          </div>
        </div>
        <div class="role-action-row">${actionBtn}</div>
      `;
    }

    const expNextText = levelInfo.next
      ? `다음 레벨까지 ${levelInfo.next.minExp - student.exp} EXP 남았어요!`
      : '최고 레벨을 달성했어요! 🌟';

    return `
      <div class="grid-2">
        <section class="card hero-card">
          <div class="hero-avatar-wrap">
            ${window.KKUM_SVG.renderAvatar(student.equipped, 190)}
          </div>
          <div class="hero-details">
            <div class="greeting">${student.name} 학생, 안녕! 👋</div>
            <div class="level-box">
              <div class="level-header">
                <span>${levelInfo.current.icon} <strong>Lv.${levelInfo.current.level}</strong> ${levelInfo.current.title}</span>
                <span>${student.exp} EXP</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${levelInfo.progressPercent}%"></div>
              </div>
              <div class="level-sub">${expNextText}</div>
            </div>
            <div class="quick-stats">
              <div class="qstat">
                <span class="qstat-label">내 지갑</span>
                <span class="qstat-val">${student.kkum.toLocaleString()} 꿈</span>
              </div>
              <div class="qstat">
                <span class="qstat-label">총 수확</span>
                <span class="qstat-val">${student.harvestCount || 0}번 🍎</span>
              </div>
            </div>
            <div class="hero-btns">
              <button class="btn btn-secondary btn-sm" data-student-tab="closet">👕 캐릭터 꾸미기</button>
              <button class="btn btn-secondary btn-sm" data-student-tab="shop">🛍️ 상점 가기</button>
            </div>
          </div>
        </section>

        <div class="stack">
          <section class="card">
            <div class="card-head">
              <h2>📌 오늘의 1인 1역</h2>
            </div>
            ${roleActionHtml}
          </section>

          <section class="card farm-summary-card">
            <div class="card-head">
              <h2>🌾 내 과일 농장 현황</h2>
              <button class="btn btn-primary btn-sm" data-student-tab="farm">농장 가기 →</button>
            </div>
            <div class="farm-mini-row">
              <div class="mini-box">
                <span class="mini-num">${plantedCount} / ${student.plots.length}</span>
                <span class="mini-lbl">심어진 밭</span>
              </div>
              <div class="mini-box ${readyCount > 0 ? 'highlight' : ''}">
                <span class="mini-num">${readyCount}개</span>
                <span class="mini-lbl">수확 가능 과일</span>
              </div>
              <div class="mini-box">
                <span class="mini-num">💧${student.farmInventory.care_water || 0} · ☀️${student.farmInventory.care_sun || 0}</span>
                <span class="mini-lbl">보유 물·햇빛</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;
  },

  renderFarm(student) {
    const allSeeds = window.KKUM_STORE.getState().shopItems.filter((i) => i.category === 'seed');
    const allCares = window.KKUM_STORE.getState().shopItems.filter((i) => i.category === 'care');
    const allDecors = window.KKUM_STORE.getState().shopItems.filter((i) => i.category === 'farm_decor');

    const activeDecors = student.activeFarmDecors || [];
    const decorEmojis = activeDecors
      .map((id) => window.KKUM_STORE.getItemById(id))
      .filter(Boolean)
      .map((item) => `<span class="farm-decor-chip">${item.emoji} ${item.name}</span>`)
      .join('');

    const selectedPlot = student.plots[this.selectedPlotIndex] || student.plots[0];
    const selectedSeed = selectedPlot && selectedPlot.cropItemId ? window.KKUM_STORE.getItemById(selectedPlot.cropItemId) : null;
    const selectedStage = window.KKUM_SVG.getCropStage(selectedPlot, selectedSeed);

    const plotsHtml = student.plots.map((plot, idx) => {
      const seed = plot.cropItemId ? window.KKUM_STORE.getItemById(plot.cropItemId) : null;
      const stage = window.KKUM_SVG.getCropStage(plot, seed);
      const isSelected = idx === this.selectedPlotIndex;
      return `
        <button class="farm-plot ${isSelected ? 'selected' : ''} ${stage.ready ? 'ready' : ''}" data-select-plot="${idx}">
          <div class="plot-num">${idx + 1}번 밭</div>
          <div class="plot-svg-wrap">${window.KKUM_SVG.renderCropSvg(plot, seed, 108)}</div>
          <div class="plot-name">${seed ? seed.name.replace(' 씨앗', '').replace(' 묘목', '') : '비어 있음'}</div>
          <div class="plot-stage">${stage.label}</div>
          ${seed ? `
            <div class="progress-track sm">
              <div class="progress-fill ${stage.ready ? 'gold' : ''}" style="width:${stage.percent}%"></div>
            </div>
            <div class="plot-count">${plot.progress} / ${plot.needCare}</div>
          ` : '<div class="plot-count">클릭해서 심기</div>'}
        </button>
      `;
    }).join('');

    // 선택된 밭 액션 패널
    let actionPanelHtml = '';
    if (!selectedPlot.cropItemId) {
      const ownedSeeds = allSeeds.filter((s) => (student.farmInventory[s.id] || 0) > 0);
      actionPanelHtml = `
        <h3>🌱 ${this.selectedPlotIndex + 1}번 밭에 씨앗 심기</h3>
        ${ownedSeeds.length === 0
          ? `<p class="muted">보유한 씨앗이 없어요. 꿈 상점에서 씨앗을 사 오세요!</p>
             <button class="btn btn-primary btn-sm" data-student-tab="shop">🛍️ 씨앗 사러 가기</button>`
          : `<div class="inv-grid">
              ${ownedSeeds.map((s) => `
                <button class="inv-btn" data-plant-seed="${s.id}">
                  <span class="inv-emoji">${s.emoji}</span>
                  <span><strong>${s.name}</strong> (${student.farmInventory[s.id]}개)</span>
                  <span class="inv-sub">수확 +${s.rewardKkum}꿈</span>
                </button>
              `).join('')}
            </div>`
        }
      `;
    } else if (selectedStage.ready) {
      actionPanelHtml = `
        <h3>🎉 ${this.selectedPlotIndex + 1}번 밭 수확 준비 완료!</h3>
        <p>${selectedSeed.emoji} <strong>${selectedSeed.name.replace(' 씨앗', '').replace(' 묘목', '')}</strong>이(가) 먹음직스럽게 다 자랐어요!</p>
        <button class="btn btn-gold btn-lg" id="btn-harvest-plot">🧺 수확하고 +${selectedSeed.rewardKkum} 꿈 받기!</button>
      `;
    } else {
      actionPanelHtml = `
        <h3>💧 ${this.selectedPlotIndex + 1}번 밭 돌보기 (${selectedPlot.progress}/${selectedPlot.needCare})</h3>
        <p class="muted">물이나 햇빛을 주면 과일이 자라고 경험치(+5 EXP)도 올라요!</p>
        <div class="inv-grid">
          ${allCares.map((c) => {
            const cnt = student.farmInventory[c.id] || 0;
            return `
              <button class="inv-btn ${cnt === 0 ? 'empty' : ''}" data-care-item="${c.id}" ${cnt === 0 ? 'disabled' : ''}>
                <span class="inv-emoji">${c.emoji}</span>
                <span><strong>${c.name}</strong> (${cnt}개)</span>
                <span class="inv-sub">성장 +${c.carePower}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div style="margin-top:10px;">
          <button class="btn btn-ghost btn-sm" data-student-tab="shop">🛍️ 물·햇빛 더 사기</button>
        </div>
      `;
    }

    // 농장 꾸미기 보유 목록
    const ownedDecors = allDecors.filter((d) => (student.farmDecors || []).includes(d.id));
    const decorManageHtml = ownedDecors.length === 0
      ? `<p class="muted">아직 농장 꾸미기 아이템이 없어요. 상점에서 울타리나 풍차를 사 보세요!</p>`
      : `<div class="decor-toggle-list">
          ${ownedDecors.map((d) => {
            const on = activeDecors.includes(d.id);
            return `
              <button class="btn btn-sm ${on ? 'btn-primary' : 'btn-ghost'}" data-toggle-decor="${d.id}">
                ${d.emoji} ${d.name} ${on ? '✓ 배치됨' : '(꺼짐)'}
              </button>
            `;
          }).join('')}
        </div>`;

    return `
      <section class="card farm-stage-card">
        <div class="card-head">
          <h2>🍓 ${student.name}의 꿈나무 과일 농장</h2>
          <div class="farm-decor-bar">
            ${decorEmojis || '<span class="muted">꾸미기 아이템을 배치하면 농장 풍경에 나타나요!</span>'}
          </div>
        </div>
        <div class="farm-scene-wrap">
          ${window.KKUM_SVG.renderFarmScene(student)}
        </div>
        <div class="farm-grid">
          ${plotsHtml}
        </div>
      </section>

      <div class="grid-2" style="margin-top:16px;">
        <section class="card">${actionPanelHtml}</section>
        <section class="card">
          <h3>🏡 내 농장 꾸미기</h3>
          ${decorManageHtml}
        </section>
      </div>
    `;
  },

  renderBank(student) {
    const rows = student.transactions.map((tx) => {
      const isPlus = tx.amount >= 0;
      return `
        <tr>
          <td class="muted">${tx.date}</td>
          <td>${tx.reason}</td>
          <td class="${isPlus ? 'txt-plus' : 'txt-minus'}"><strong>${isPlus ? '+' : ''}${tx.amount.toLocaleString()} 꿈</strong></td>
          <td>${tx.balance.toLocaleString()} 꿈</td>
        </tr>
      `;
    }).join('');

    return `
      <section class="card">
        <div class="card-head">
          <h2>📒 ${student.name}의 꿈 통장</h2>
          <div class="pill-stat kkum-pill">현재 잔액: <strong>${student.kkum.toLocaleString()} 꿈</strong></div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>날짜</th>
                <th>내용</th>
                <th>입금 / 출금</th>
                <th>잔액</th>
              </tr>
            </thead>
            <tbody>
              ${rows || '<tr><td colspan="4" class="muted center">아직 거래 내역이 없어요.</td></tr>'}
            </tbody>
          </table>
        </div>
      </section>
    `;
  },

  renderShop(student, levelInfo) {
    const cats = [
      { id: 'all', label: '전체' },
      { id: 'character', label: '👕 캐릭터 꾸미기' },
      { id: 'seed', label: '🍓 과일 씨앗' },
      { id: 'care', label: '💧 물·햇빛' },
      { id: 'farm_decor', label: '🏡 농장 꾸미기' }
    ];

    const items = window.KKUM_STORE.getState().shopItems.filter((item) => {
      if (item.price === 0 && item.defaultOwned) return false;
      if (this.shopCategory === 'all') return true;
      return item.category === this.shopCategory;
    });

    const previewEq = this.previewEquipped || student.equipped;

    const itemsHtml = items.map((item) => {
      const isOwnedChar = item.category === 'character' && student.ownedAvatarItems.includes(item.id);
      const isOwnedDecor = item.category === 'farm_decor' && (student.farmDecors || []).includes(item.id);
      const isOwnedUnique = isOwnedChar || isOwnedDecor;
      const locked = levelInfo.current.level < (item.minLevel || 1);
      const invCount = (item.category === 'seed' || item.category === 'care') ? (student.farmInventory[item.id] || 0) : 0;

      return `
        <div class="shop-card ${locked ? 'locked' : ''}">
          <div class="shop-emoji">${item.emoji}</div>
          <div class="shop-info">
            <div class="shop-title-row">
              <strong>${item.name}</strong>
              ${item.minLevel > 1 ? `<span class="badge ${locked ? 'badge-wait' : 'badge-lv'}">Lv.${item.minLevel}+</span>` : ''}
            </div>
            <p class="muted sm-txt">${item.desc}</p>
            ${invCount > 0 ? `<div class="inv-badge">보유 중: ${invCount}개</div>` : ''}
          </div>
          <div class="shop-actions">
            <div class="price-tag">✨ ${item.price} 꿈</div>
            <div class="btn-row">
              ${item.category === 'character' ? `<button class="btn btn-ghost btn-xs" data-preview-item="${item.id}">입어보기</button>` : ''}
              ${isOwnedUnique
                ? `<button class="btn btn-disabled btn-xs" disabled>보유 중</button>`
                : locked
                  ? `<button class="btn btn-disabled btn-xs" disabled>Lv.${item.minLevel} 필요</button>`
                  : `<button class="btn btn-primary btn-xs" data-buy-item="${item.id}">구매하기</button>`
              }
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="shop-layout">
        <aside class="card shop-preview-panel">
          <h3>✨ 캐릭터 미리보기</h3>
          <div class="center">
            ${window.KKUM_SVG.renderAvatar(previewEq, 180)}
          </div>
          <p class="muted sm-txt center" style="margin-top:8px;">캐릭터 아이템의 '입어보기'를 누르면 여기서 바로 확인해 볼 수 있어요!</p>
          ${this.previewEquipped ? `<button class="btn btn-ghost btn-sm" id="btn-reset-preview" style="width:100%;margin-top:8px;">내 원래 모습으로</button>` : ''}
        </aside>

        <section class="card">
          <div class="card-head">
            <h2>🛍️ 꿈나무 상점</h2>
            <div class="pill-stat kkum-pill">내 지갑: <strong>${student.kkum.toLocaleString()} 꿈</strong></div>
          </div>
          <div class="sub-tabs">
            ${cats.map((c) => `
              <button class="sub-tab ${this.shopCategory === c.id ? 'active' : ''}" data-shop-cat="${c.id}">${c.label}</button>
            `).join('')}
          </div>
          <div class="shop-grid">
            ${itemsHtml}
          </div>
        </section>
      </div>
    `;
  },

  renderCloset(student) {
    const slots = window.KKUM_DATA.AVATAR_SLOTS;
    const allItems = window.KKUM_STORE.getState().shopItems;
    const ownedInSlot = allItems.filter(
      (i) => i.category === 'character' && i.slot === this.closetSlot && student.ownedAvatarItems.includes(i.id)
    );

    return `
      <div class="grid-2">
        <section class="card center">
          <h2>👕 내 캐릭터</h2>
          <div style="margin:16px 0;">
            ${window.KKUM_SVG.renderAvatar(student.equipped, 220)}
          </div>
          <p class="muted">오른쪽에서 부위를 고르고 아이템을 눌러 바로 갈아입어 보세요!</p>
        </section>

        <section class="card">
          <h3>부위 선택</h3>
          <div class="sub-tabs">
            ${slots.map((s) => `
              <button class="sub-tab ${this.closetSlot === s.id ? 'active' : ''}" data-closet-slot="${s.id}">${s.label}</button>
            `).join('')}
          </div>

          <div class="closet-grid">
            ${ownedInSlot.map((item) => {
              const equipped = student.equipped[this.closetSlot] === item.id;
              return `
                <button class="closet-item ${equipped ? 'equipped' : ''}" data-equip-item="${item.id}">
                  <span class="closet-emoji">${item.emoji}</span>
                  <span><strong>${item.name}</strong></span>
                  <span class="closet-status">${equipped ? '✓ 착용 중' : '입기'}</span>
                </button>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }
};
