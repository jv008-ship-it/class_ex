// 꿈나무 반 금융경제교실 - 상태 관리 및 로컬스토리지 저장소

(function () {
  const STORAGE_KEY = 'kkumnamu_class_v3';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowStr() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function createInitialState() {
    return {
      className: '꿈나무 반',
      classCode: window.KKUM_DATA.DEFAULT_CLASS_CODE,
      teacherPin: window.KKUM_DATA.DEFAULT_TEACHER_PIN,
      roles: clone(window.KKUM_DATA.ROLES),
      shopItems: clone(window.KKUM_DATA.SHOP_ITEMS),
      students: clone(window.KKUM_DATA.INITIAL_STUDENTS)
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.students)) return createInitialState();
      // 새 아바타 슬롯(hair, top, bottom, shoes) 호환 마이그레이션
      const defaults = {
        hair: 'hair_short',
        top: 'top_basic',
        bottom: 'bottom_basic',
        shoes: 'shoes_basic'
      };
      parsed.students.forEach((stu) => {
        stu.equipped = stu.equipped || {};
        stu.ownedAvatarItems = stu.ownedAvatarItems || [];
        Object.entries(defaults).forEach(([slot, itemId]) => {
          if (!stu.equipped[slot]) stu.equipped[slot] = itemId;
          if (!stu.ownedAvatarItems.includes(itemId)) stu.ownedAvatarItems.push(itemId);
        });
      });
      parsed.shopItems = clone(window.KKUM_DATA.SHOP_ITEMS);
      return parsed;
    } catch (e) {
      return createInitialState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state:', e);
    }
  }

  function getLevelInfo(exp) {
    const levels = window.KKUM_DATA.LEVELS;
    let current = levels[0];
    let next = null;
    for (let i = 0; i < levels.length; i++) {
      if (exp >= levels[i].minExp) {
        current = levels[i];
        next = levels[i + 1] || null;
      }
    }
    const progressPercent = next
      ? Math.min(100, Math.round(((exp - current.minExp) / (next.minExp - current.minExp)) * 100))
      : 100;
    return { current, next, progressPercent };
  }

  function addTransaction(student, reason, amount) {
    student.kkum = Math.max(0, student.kkum + amount);
    student.transactions.unshift({
      id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      date: nowStr(),
      reason,
      amount,
      balance: student.kkum
    });
  }

  function grantExpAndCheckLevelUp(student, expGain) {
    if (!expGain || expGain <= 0) return null;
    const before = getLevelInfo(student.exp).current.level;
    student.exp += expGain;
    const afterInfo = getLevelInfo(student.exp);
    const after = afterInfo.current.level;
    if (after > before) {
      let totalBonus = 0;
      for (const lv of window.KKUM_DATA.LEVELS) {
        if (lv.level > before && lv.level <= after && lv.bonusKkum > 0) {
          totalBonus += lv.bonusKkum;
        }
      }
      if (totalBonus > 0) {
        addTransaction(student, `레벨업 축하금 (Lv.${after} ${afterInfo.current.title})`, totalBonus);
      }
      return { newLevel: afterInfo.current, bonusKkum: totalBonus };
    }
    return null;
  }

  window.KKUM_STORE = {
    getState: () => state,
    save: saveState,
    getLevelInfo,

    getStudentById: (id) => state.students.find((s) => s.id === id),
    getRoleById: (id) => state.roles.find((r) => r.id === id),
    getItemById: (id) => state.shopItems.find((i) => i.id === id),

    // 학생: 1인 1역 수행 완료 요청
    submitRoleComplete(studentId) {
      const stu = this.getStudentById(studentId);
      if (!stu || !stu.roleId) return { ok: false, msg: '배정된 역할이 없어요.' };
      if (stu.roleStatus === 'pending') return { ok: false, msg: '선생님 승인을 기다리는 중이에요!' };
      if (stu.roleStatus === 'approved_today') return { ok: false, msg: '오늘 역할 보상을 이미 받았어요!' };
      stu.roleStatus = 'pending';
      saveState();
      return { ok: true, msg: '역할 완료를 신청했어요! 선생님이 확인하면 꿈을 받아요.' };
    },

    // 교사: 1인 1역 승인 및 보상 지급
    approveRole(studentId) {
      const stu = this.getStudentById(studentId);
      if (!stu) return { ok: false };
      const role = this.getRoleById(stu.roleId);
      if (!role) return { ok: false, msg: '배정된 역할이 없습니다.' };
      addTransaction(stu, `1인 1역 보상 (${role.name})`, role.kkum);
      const levelUp = grantExpAndCheckLevelUp(stu, role.exp);
      stu.roleStatus = 'approved_today';
      saveState();
      return { ok: true, student: stu, role, levelUp };
    },

    // 교사: 대기 중인 모든 역할 일괄 승인
    approveAllPendingRoles() {
      const pending = state.students.filter((s) => s.roleStatus === 'pending');
      if (pending.length === 0) return { ok: false, count: 0 };
      pending.forEach((s) => this.approveRole(s.id));
      return { ok: true, count: pending.length };
    },

    // 교사: 전체 학생 1인 1역 주급/일당 일괄 지급 & 오늘 상태 초기화 옵션
    payAllRolesBatch() {
      let count = 0;
      state.students.forEach((stu) => {
        const role = this.getRoleById(stu.roleId);
        if (role) {
          addTransaction(stu, `1인 1역 일괄 지급 (${role.name})`, role.kkum);
          grantExpAndCheckLevelUp(stu, role.exp);
          stu.roleStatus = 'approved_today';
          count++;
        }
      });
      saveState();
      return { ok: true, count };
    },

    resetDailyRoleStatus() {
      state.students.forEach((stu) => {
        stu.roleStatus = 'idle';
      });
      saveState();
    },

    // 교사: 수동 꿈 지급/차감
    adjustStudentKkum(studentId, amount, expGain, reason) {
      const stu = this.getStudentById(studentId);
      if (!stu) return { ok: false };
      if (amount !== 0) {
        addTransaction(stu, reason || (amount > 0 ? '선생님 보너스' : '규칙 차감'), amount);
      }
      const levelUp = expGain > 0 ? grantExpAndCheckLevelUp(stu, expGain) : null;
      saveState();
      return { ok: true, levelUp };
    },

    // 학생: 상점 아이템 구매
    buyItem(studentId, itemId, qty = 1) {
      const stu = this.getStudentById(studentId);
      const item = this.getItemById(itemId);
      if (!stu || !item) return { ok: false, msg: '정보를 찾을 수 없어요.' };

      const levelInfo = getLevelInfo(stu.exp).current;
      if (levelInfo.level < (item.minLevel || 1)) {
        return { ok: false, msg: `Lv.${item.minLevel}부터 구매할 수 있어요!` };
      }

      if (item.category === 'character' && stu.ownedAvatarItems.includes(itemId)) {
        return { ok: false, msg: '이미 옷장에 가지고 있는 아이템이에요!' };
      }
      if (item.category === 'farm_decor' && stu.farmDecors.includes(itemId)) {
        return { ok: false, msg: '이미 가지고 있는 농장 꾸미기 아이템이에요!' };
      }

      const totalCost = item.price * qty;
      if (stu.kkum < totalCost) {
        return { ok: false, msg: `꿈이 부족해요! (${totalCost - stu.kkum} 꿈 더 필요해요)` };
      }

      const label = qty > 1 ? `상점 구매: ${item.name} x${qty}` : `상점 구매: ${item.name}`;
      addTransaction(stu, label, -totalCost);

      if (item.category === 'character') {
        stu.ownedAvatarItems.push(itemId);
        // 구매 즉시 착용
        stu.equipped[item.slot] = itemId;
      } else if (item.category === 'farm_decor') {
        stu.farmDecors.push(itemId);
        if (!stu.activeFarmDecors.includes(itemId)) {
          stu.activeFarmDecors.push(itemId);
        }
      } else if (item.category === 'seed' || item.category === 'care') {
        stu.farmInventory[itemId] = (stu.farmInventory[itemId] || 0) + qty;
      }

      saveState();
      return { ok: true, msg: `'${item.name}'을(를) 구매했어요!`, item };
    },

    // 학생: 캐릭터 아이템 장착
    equipAvatarItem(studentId, itemId) {
      const stu = this.getStudentById(studentId);
      const item = this.getItemById(itemId);
      if (!stu || !item || item.category !== 'character') return { ok: false };
      if (!stu.ownedAvatarItems.includes(itemId)) return { ok: false };
      stu.equipped[item.slot] = itemId;
      saveState();
      return { ok: true };
    },

    // 학생: 농장 꾸미기 토글
    toggleFarmDecor(studentId, itemId) {
      const stu = this.getStudentById(studentId);
      if (!stu || !stu.farmDecors.includes(itemId)) return { ok: false };
      const idx = stu.activeFarmDecors.indexOf(itemId);
      if (idx >= 0) stu.activeFarmDecors.splice(idx, 1);
      else stu.activeFarmDecors.push(itemId);
      saveState();
      return { ok: true };
    },

    // 학생: 농장 밭에 씨앗 심기
    plantSeed(studentId, plotIndex, seedItemId) {
      const stu = this.getStudentById(studentId);
      const seed = this.getItemById(seedItemId);
      if (!stu || !seed || seed.category !== 'seed') return { ok: false, msg: '씨앗 정보를 찾지 못했어요.' };
      if ((stu.farmInventory[seedItemId] || 0) <= 0) return { ok: false, msg: '보유한 씨앗이 없어요. 상점에서 사 오세요!' };
      const plot = stu.plots[plotIndex];
      if (!plot || plot.cropItemId) return { ok: false, msg: '이미 작물이 자라고 있는 밭이에요.' };

      stu.farmInventory[seedItemId] -= 1;
      plot.cropItemId = seedItemId;
      plot.progress = 0;
      plot.needCare = seed.needCare || 3;
      saveState();
      return { ok: true, msg: `${seed.name}을(를) 심었어요! 물과 햇빛을 주세요.` };
    },

    // 학생: 농장 작물에 물/햇빛/영양제 주기
    carePlot(studentId, plotIndex, careItemId) {
      const stu = this.getStudentById(studentId);
      const careItem = this.getItemById(careItemId);
      if (!stu || !careItem || careItem.category !== 'care') return { ok: false, msg: '돌보기 아이템이 아니에요.' };
      if ((stu.farmInventory[careItemId] || 0) <= 0) return { ok: false, msg: `${careItem.name}이(가) 부족해요! 상점에서 사 오세요.` };
      const plot = stu.plots[plotIndex];
      if (!plot || !plot.cropItemId) return { ok: false, msg: '먼저 씨앗을 심어주세요!' };
      if (plot.progress >= plot.needCare) return { ok: false, msg: '이미 다 자랐어요! 수확 버튼을 눌러주세요.' };

      stu.farmInventory[careItemId] -= 1;
      plot.progress = Math.min(plot.needCare, plot.progress + (careItem.carePower || 1));
      const levelUp = grantExpAndCheckLevelUp(stu, 5); // 돌보기 소량 경험치
      saveState();
      return {
        ok: true,
        msg: `${careItem.emoji} ${careItem.name}을(를) 주었어요! (${plot.progress}/${plot.needCare})`,
        readyToHarvest: plot.progress >= plot.needCare,
        levelUp
      };
    },

    // 학생: 다 자란 과일 수확하기
    harvestPlot(studentId, plotIndex) {
      const stu = this.getStudentById(studentId);
      const plot = stu && stu.plots[plotIndex];
      if (!stu || !plot || !plot.cropItemId) return { ok: false, msg: '수확할 작물이 없어요.' };
      if (plot.progress < plot.needCare) return { ok: false, msg: '아직 덜 자랐어요! 물과 햇빛을 더 주세요.' };

      const seed = this.getItemById(plot.cropItemId);
      const rewardKkum = seed ? seed.rewardKkum : 50;
      const rewardExp = seed ? seed.rewardExp : 20;
      const cropName = seed ? seed.name.replace(' 씨앗', '').replace(' 묘목', '') : '과일';

      addTransaction(stu, `과일 농장 수확 (${cropName})`, rewardKkum);
      const levelUp = grantExpAndCheckLevelUp(stu, rewardExp);
      stu.harvestCount = (stu.harvestCount || 0) + 1;

      plot.cropItemId = null;
      plot.progress = 0;
      plot.needCare = 0;
      saveState();
      return { ok: true, cropName, emoji: seed ? seed.emoji : '🍎', rewardKkum, rewardExp, levelUp };
    },

    // 교사: 학생 추가/삭제/PIN초기화/역할변경
    addStudent(name, initialKkum = 100, pin = '1234', roleId = '') {
      const id = 'stu_' + Date.now();
      const newStu = {
        id,
        name: name.trim(),
        pin: pin || '1234',
        kkum: Number(initialKkum) || 0,
        exp: 0,
        roleId: roleId || (state.roles[0] ? state.roles[0].id : ''),
        roleStatus: 'idle',
        equipped: {
          bg: 'bg_meadow',
          hair: 'hair_short',
          face: 'face_smile',
          top: 'top_basic',
          bottom: 'bottom_basic',
          shoes: 'shoes_basic',
          hat: 'hat_none',
          prop: 'prop_none',
          pet: 'pet_none'
        },
        ownedAvatarItems: ['bg_meadow', 'hair_short', 'face_smile', 'top_basic', 'bottom_basic', 'shoes_basic', 'hat_none', 'prop_none', 'pet_none'],
        farmInventory: { seed_strawberry: 1, care_water: 2, care_sun: 2 },
        farmDecors: [],
        activeFarmDecors: [],
        plots: [
          { index: 0, cropItemId: null, progress: 0, needCare: 0 },
          { index: 1, cropItemId: null, progress: 0, needCare: 0 },
          { index: 2, cropItemId: null, progress: 0, needCare: 0 },
          { index: 3, cropItemId: null, progress: 0, needCare: 0 }
        ],
        harvestCount: 0,
        transactions: [
          { id: 'tx_' + Date.now(), date: nowStr(), reason: '꿈나무 반 합류 축하금', amount: Number(initialKkum) || 0, balance: Number(initialKkum) || 0 }
        ]
      };
      state.students.push(newStu);
      saveState();
      return newStu;
    },

    removeStudent(studentId) {
      state.students = state.students.filter((s) => s.id !== studentId);
      saveState();
    },

    assignRole(studentId, roleId) {
      const stu = this.getStudentById(studentId);
      if (stu) {
        stu.roleId = roleId;
        stu.roleStatus = 'idle';
        saveState();
      }
    },

    resetStudentPin(studentId, newPin = '1234') {
      const stu = this.getStudentById(studentId);
      if (stu) {
        stu.pin = newPin;
        saveState();
      }
    },

    // 교사: 1인 1역 추가/삭제
    addRole(role) {
      state.roles.push({
        id: 'role_' + Date.now(),
        name: role.name,
        desc: role.desc || '',
        kkum: Number(role.kkum) || 30,
        exp: Number(role.exp) || 20,
        cycle: role.cycle || '일간',
        icon: role.icon || '⭐'
      });
      saveState();
    },

    deleteRole(roleId) {
      state.roles = state.roles.filter((r) => r.id !== roleId);
      state.students.forEach((s) => {
        if (s.roleId === roleId) s.roleId = '';
      });
      saveState();
    },

    // 교사: 상점 아이템 가격/레벨 수정
    updateShopItem(itemId, price, minLevel) {
      const item = this.getItemById(itemId);
      if (item) {
        item.price = Math.max(0, Number(price) || 0);
        item.minLevel = Math.max(1, Number(minLevel) || 1);
        saveState();
      }
    },

    // 교사: 학급 설정 및 백업/초기화
    updateClassSettings(classCode, teacherPin) {
      if (classCode) state.classCode = classCode.trim();
      if (teacherPin) state.teacherPin = teacherPin.trim();
      saveState();
    },

    exportBackupJson() {
      return JSON.stringify(state, null, 2);
    },

    importBackupJson(jsonStr) {
      try {
        const parsed = JSON.parse(jsonStr);
        if (!parsed || !Array.isArray(parsed.students)) return false;
        state = parsed;
        saveState();
        return true;
      } catch (e) {
        return false;
      }
    },

    resetToDemo() {
      state = createInitialState();
      saveState();
    }
  };
})();
