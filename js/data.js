// 꿈나무 반 금융경제교실 - 기본 데이터 및 카탈로그 정의

window.KKUM_DATA = {
  DEFAULT_CLASS_CODE: '꿈나무',
  DEFAULT_TEACHER_PIN: '1234',

  LEVELS: [
    { level: 1, title: '씨앗 꿈나무', minExp: 0, bonusKkum: 0, icon: '🌱' },
    { level: 2, title: '새싹 꿈나무', minExp: 100, bonusKkum: 30, icon: '🌿' },
    { level: 3, title: '잎새 꿈나무', minExp: 250, bonusKkum: 50, icon: '🍀' },
    { level: 4, title: '꽃봉오리 꿈나무', minExp: 450, bonusKkum: 80, icon: '🌸' },
    { level: 5, title: '열매 꿈나무', minExp: 700, bonusKkum: 120, icon: '🍎' },
    { level: 6, title: '황금 꿈나무', minExp: 1000, bonusKkum: 200, icon: '🌟' }
  ],

  ROLES: [
    { id: 'role_light_off', name: '불끄기 담당', desc: '이동 수업이나 하교할 때 교실 불을 꼼꼼히 꺼요.', kkum: 30, exp: 25, cycle: '일간', icon: '💡' },
    { id: 'role_nurse', name: '간호사 (다친 친구 밴드 붙여주기)', desc: '다친 친구가 있으면 다정하게 챙기고 밴드를 붙여줘요.', kkum: 35, exp: 30, cycle: '일간', icon: '🩹' },
    { id: 'role_recycle_1', name: '분리수거1', desc: '교실 쓰레기를 종류별로 깔끔하게 분리수거해요.', kkum: 30, exp: 25, cycle: '일간', icon: '♻️' },
    { id: 'role_recycle_2', name: '분리수거2', desc: '교실 쓰레기를 종류별로 깔끔하게 분리수거해요.', kkum: 30, exp: 25, cycle: '일간', icon: '♻️' },
    { id: 'role_recycle_3', name: '분리수거3', desc: '교실 쓰레기를 종류별로 깔끔하게 분리수거해요.', kkum: 30, exp: 25, cycle: '일간', icon: '♻️' },
    { id: 'role_clean_science', name: '특별 청소부대 (과학실)', desc: '과학실 구석구석을 깨끗하게 청소하고 정리해요.', kkum: 35, exp: 30, cycle: '일간', icon: '🔬' },
    { id: 'role_clean_after', name: '특별 청소부대 (방과후실)', desc: '방과후실 구석구석을 깨끗하게 청소하고 정리해요.', kkum: 35, exp: 30, cycle: '일간', icon: '🧹' },
    { id: 'role_broadcast', name: '방송국 (자리에 앉도록 말하기)', desc: '수업 시작 전 친구들이 자리에 앉도록 안내해요.', kkum: 30, exp: 25, cycle: '일간', icon: '🎙️' },
    { id: 'role_delivery', name: '택배기사', desc: '가정통신문이나 물건을 친구들에게 전달해요.', kkum: 30, exp: 25, cycle: '일간', icon: '📦' },
    { id: 'role_window', name: '창문 열기', desc: '교실 환기를 위해 아침과 쉬는 시간에 창문을 열어요.', kkum: 25, exp: 20, cycle: '일간', icon: '🪟' },
    { id: 'role_sweep_hall', name: '복도쓸기', desc: '우리 반 앞 복도를 빗자루로 깨끗하게 쓸어요.', kkum: 30, exp: 25, cycle: '일간', icon: '🧹' },
    { id: 'role_sweep_front', name: '앞쓸기', desc: '교실 앞쪽 바닥을 깨끗하게 쓸어요.', kkum: 30, exp: 25, cycle: '일간', icon: '🧹' },
    { id: 'role_sweep_back', name: '뒤쓸기', desc: '교실 뒤쪽 바닥을 깨끗하게 쓸어요.', kkum: 30, exp: 25, cycle: '일간', icon: '🧹' },
    { id: 'role_police', name: '경찰관 (휴대폰 검사)', desc: '등교 후 휴대폰을 바르게 제출했는지 확인해요.', kkum: 30, exp: 25, cycle: '일간', icon: '👮' },
    { id: 'role_extra_1', name: '여분1', desc: '빈 역할이나 선생님이 급하게 필요한 일을 도와줘요.', kkum: 30, exp: 25, cycle: '일간', icon: '🌟' },
    { id: 'role_extra_2', name: '여분2', desc: '빈 역할이나 선생님이 급하게 필요한 일을 도와줘요.', kkum: 30, exp: 25, cycle: '일간', icon: '🌟' },
    { id: 'role_extra_3', name: '여분3', desc: '빈 역할이나 선생님이 급하게 필요한 일을 도와줘요.', kkum: 30, exp: 25, cycle: '일간', icon: '🌟' }
  ],

  // 캐릭터 커스터마이징 부위
  AVATAR_SLOTS: [
    { id: 'hair', label: '💇 헤어' },
    { id: 'top', label: '👕 상의' },
    { id: 'bottom', label: '👖 하의' },
    { id: 'shoes', label: '👟 신발' },
    { id: 'face', label: '😊 표정' },
    { id: 'hat', label: '🧢 모자·안경' },
    { id: 'prop', label: '🎒 소품' },
    { id: 'pet', label: '🐥 펫' },
    { id: 'bg', label: '🌿 배경' }
  ],

  // 상점 아이템 카탈로그
  SHOP_ITEMS: [
    // --- 캐릭터: 배경 ---
    { id: 'bg_meadow', category: 'character', slot: 'bg', name: '초록 들판 배경', price: 0, minLevel: 1, desc: '상쾌한 기본 들판 배경이에요.', emoji: '🌿', defaultOwned: true },
    { id: 'bg_sky', category: 'character', slot: 'bg', name: '뭉게구름 하늘', price: 60, minLevel: 1, desc: '파란 하늘에 하얀 구름이 둥실!', emoji: '☁️' },
    { id: 'bg_sunset', category: 'character', slot: 'bg', name: '노을빛 언덕', price: 110, minLevel: 2, desc: '따뜻한 주황빛 노을 배경이에요.', emoji: '🌇' },
    { id: 'bg_star', category: 'character', slot: 'bg', name: '별빛 밤하늘', price: 180, minLevel: 3, desc: '반짝이는 별이 가득한 밤하늘!', emoji: '🌌' },

    // --- 캐릭터: 헤어 ---
    { id: 'hair_short', category: 'character', slot: 'hair', name: '단정 갈색 숏컷', price: 0, minLevel: 1, desc: '기본 단정한 갈색 머리예요.', emoji: '🧑', defaultOwned: true },
    { id: 'hair_bob', category: 'character', slot: 'hair', name: '상큼 단발머리', price: 50, minLevel: 1, desc: '귀여운 똑단발 스타일이에요.', emoji: '👧' },
    { id: 'hair_twin', category: 'character', slot: 'hair', name: '양갈래 리본 머리', price: 80, minLevel: 1, desc: '발랄한 양갈래 묶음 머리!', emoji: '🎀' },
    { id: 'hair_blonde', category: 'character', slot: 'hair', name: '반짝 금발 웨이브', price: 110, minLevel: 2, desc: '화사한 노란빛 웨이브 헤어예요.', emoji: '👱' },
    { id: 'hair_pink', category: 'character', slot: 'hair', name: '솜사탕 핑크 헤어', price: 150, minLevel: 3, desc: '달콤한 분홍색 특별 염색 머리!', emoji: '🌸' },
    { id: 'hair_spiky', category: 'character', slot: 'hair', name: '멋쟁이 스파이크 헤어', price: 130, minLevel: 2, desc: '활기차고 멋진 뾰족 머리!', emoji: '⚡' },

    // --- 캐릭터: 상의 ---
    { id: 'top_basic', category: 'character', slot: 'top', name: '꿈나무 반 티셔츠', price: 0, minLevel: 1, desc: '편안한 기본 연두색 티셔츠예요.', emoji: '👕', defaultOwned: true },
    { id: 'top_stripe', category: 'character', slot: 'top', name: '파랑 줄무늬 티셔츠', price: 60, minLevel: 1, desc: '시원한 바다 느낌의 스트라이프 티!', emoji: '👔' },
    { id: 'top_farmer', category: 'character', slot: 'top', name: '체크 농부 셔츠', price: 80, minLevel: 1, desc: '농장 일하기 딱 좋은 체크 셔츠!', emoji: '🦺' },
    { id: 'top_hoodie', category: 'character', slot: 'top', name: '딸기 후드티', price: 120, minLevel: 2, desc: '달콤한 분홍색 딸기 후드티예요.', emoji: '🧥' },
    { id: 'top_school', category: 'character', slot: 'top', name: '단정 칼라 조끼', price: 140, minLevel: 3, desc: '똑똑해 보이는 남색 니트 조끼!', emoji: '🎓' },
    { id: 'top_cape', category: 'character', slot: 'top', name: '황금 영웅 망토', price: 220, minLevel: 4, desc: '멋진 꿈나무 영웅의 황금 망토!', emoji: '🦸' },

    // --- 캐릭터: 하의 ---
    { id: 'bottom_basic', category: 'character', slot: 'bottom', name: '편한 면 반바지', price: 0, minLevel: 1, desc: '활동하기 편한 기본 반바지예요.', emoji: '🩳', defaultOwned: true },
    { id: 'bottom_jeans', category: 'character', slot: 'bottom', name: '튼튼 청바지', price: 65, minLevel: 1, desc: '어디에나 잘 어울리는 파란 청바지!', emoji: '👖' },
    { id: 'bottom_skirt', category: 'character', slot: 'bottom', name: '빨간 체크 치마', price: 85, minLevel: 1, desc: '산뜻하고 귀여운 체크 주름치마!', emoji: '👗' },
    { id: 'bottom_overalls', category: 'character', slot: 'bottom', name: '농부 멜빵 바지', price: 110, minLevel: 2, desc: '과일 농장에 찰떡인 멜빵 바지!', emoji: '🫐' },
    { id: 'bottom_sport', category: 'character', slot: 'bottom', name: '번개 트레이닝 바지', price: 130, minLevel: 3, desc: '달리기 빠를 것 같은 줄무늬 바지!', emoji: '⚡' },

    // --- 캐릭터: 신발 ---
    { id: 'shoes_basic', category: 'character', slot: 'shoes', name: '하얀 기본 운동화', price: 0, minLevel: 1, desc: '깔끔한 기본 하얀 운동화예요.', emoji: '👟', defaultOwned: true },
    { id: 'shoes_red', category: 'character', slot: 'shoes', name: '빨간 스니커즈', price: 55, minLevel: 1, desc: '톡톡 튀는 빨간색 운동화!', emoji: '🥾' },
    { id: 'shoes_boots', category: 'character', slot: 'shoes', name: '노란 농부 장화', price: 75, minLevel: 1, desc: '물 줘도 젖지 않는 튼튼한 장화!', emoji: '👢' },
    { id: 'shoes_ribbon', category: 'character', slot: 'shoes', name: '분홍 리본 구두', price: 100, minLevel: 2, desc: '아기자기한 리본이 달린 구두예요.', emoji: '🩰' },
    { id: 'shoes_wing', category: 'character', slot: 'shoes', name: '황금 날개 부츠', price: 190, minLevel: 4, desc: '하늘을 날 것 같은 전설의 부츠!', emoji: '🪽' },

    // --- 캐릭터: 표정 ---
    { id: 'face_smile', category: 'character', slot: 'face', name: '방긋 웃는 얼굴', price: 0, minLevel: 1, desc: '기분 좋은 기본 미소예요.', emoji: '😊', defaultOwned: true },
    { id: 'face_wink', category: 'character', slot: 'face', name: '상큼 윙크', price: 50, minLevel: 1, desc: '장난기 가득한 윙크 표정!', emoji: '😉' },
    { id: 'face_star', category: 'character', slot: 'face', name: '반짝반짝 눈빛', price: 90, minLevel: 2, desc: '호기심이 반짝이는 눈빛이에요.', emoji: '🤩' },
    { id: 'face_cool', category: 'character', slot: 'face', name: '선글라스 스웨그', price: 140, minLevel: 3, desc: '멋쟁이 선글라스 표정!', emoji: '😎' },

    // --- 캐릭터: 모자·안경 ---
    { id: 'hat_none', category: 'character', slot: 'hat', name: '장식 없음', price: 0, minLevel: 1, desc: '아무것도 쓰지 않은 단정한 모습이에요.', emoji: '🙂', defaultOwned: true },
    { id: 'hat_sprout', category: 'character', slot: 'hat', name: '머리 위 새싹', price: 45, minLevel: 1, desc: '머리 위에 귀여운 새싹이 뿅!', emoji: '🌱' },
    { id: 'hat_glasses', category: 'character', slot: 'hat', name: '동글이 뿔테 안경', price: 70, minLevel: 1, desc: '똑똑해 보이는 귀여운 뿔테 안경!', emoji: '👓' },
    { id: 'hat_straw', category: 'character', slot: 'hat', name: '농부 밀짚모자', price: 85, minLevel: 1, desc: '햇볕을 가려주는 시원한 밀짚모자!', emoji: '👒' },
    { id: 'hat_berry', category: 'character', slot: 'hat', name: '딸기 베레모', price: 130, minLevel: 2, desc: '새콤달콤 귀여운 딸기 모자예요.', emoji: '🍓' },
    { id: 'hat_crown', category: 'character', slot: 'hat', name: '꿈나무 왕관', price: 250, minLevel: 4, desc: '반짝이는 황금 왕관이에요.', emoji: '👑' },

    // --- 캐릭터: 손 소품 ---
    { id: 'prop_none', category: 'character', slot: 'prop', name: '빈 손', price: 0, minLevel: 1, desc: '아무것도 들지 않은 상태예요.', emoji: '✋', defaultOwned: true },
    { id: 'prop_can', category: 'character', slot: 'prop', name: '파란 물뿌리개', price: 65, minLevel: 1, desc: '농장에 물을 줄 때 쓰는 물뿌리개!', emoji: '🚿' },
    { id: 'prop_basket', category: 'character', slot: 'prop', name: '과일 바구니', price: 100, minLevel: 2, desc: '수확한 과일을 담는 튼튼한 바구니!', emoji: '🧺' },
    { id: 'prop_wand', category: 'character', slot: 'prop', name: '햇빛 마법봉', price: 190, minLevel: 3, desc: '따뜻한 햇빛을 부르는 반짝 마법봉!', emoji: '🪄' },

    // --- 캐릭터: 반려동물 ---
    { id: 'pet_none', category: 'character', slot: 'pet', name: '혼자 있기', price: 0, minLevel: 1, desc: '반려동물 없이 혼자 서 있어요.', emoji: '🐾', defaultOwned: true },
    { id: 'pet_chick', category: 'character', slot: 'pet', name: '노란 병아리', price: 120, minLevel: 1, desc: '삐약삐약 따라다니는 귀여운 병아리!', emoji: '🐥' },
    { id: 'pet_bunny', category: 'character', slot: 'pet', name: '하얀 토끼', price: 170, minLevel: 2, desc: '깡총깡총 농장을 지키는 토끼 친구!', emoji: '🐰' },
    { id: 'pet_dog', category: 'character', slot: 'pet', name: '단짝 강아지', price: 240, minLevel: 3, desc: '꼬리를 흔드는 든든한 강아지 친구!', emoji: '🐶' },

    // --- 과일 씨앗 ---
    { id: 'seed_strawberry', category: 'seed', name: '딸기 씨앗', price: 25, minLevel: 1, desc: '달콤한 딸기가 자라요. (수확 보상: 55 꿈, 20 EXP)', emoji: '🍓', cropId: 'strawberry', needCare: 3, rewardKkum: 55, rewardExp: 20 },
    { id: 'seed_apple', category: 'seed', name: '사과 묘목', price: 40, minLevel: 1, desc: '아삭한 빨간 사과가 열려요. (수확 보상: 90 꿈, 30 EXP)', emoji: '🍎', cropId: 'apple', needCare: 4, rewardKkum: 90, rewardExp: 30 },
    { id: 'seed_tangerine', category: 'seed', name: '귤 묘목', price: 50, minLevel: 2, desc: '상큼한 주황빛 귤이 주렁주렁! (수확 보상: 115 꿈, 35 EXP)', emoji: '🍊', cropId: 'tangerine', needCare: 4, rewardKkum: 115, rewardExp: 35 },
    { id: 'seed_grape', category: 'seed', name: '포도 묘목', price: 70, minLevel: 2, desc: '탱글탱글 보라색 포도! (수확 보상: 160 꿈, 45 EXP)', emoji: '🍇', cropId: 'grape', needCare: 5, rewardKkum: 160, rewardExp: 45 },
    { id: 'seed_peach', category: 'seed', name: '황금 복숭아 씨앗', price: 100, minLevel: 3, desc: '귀한 황금 복숭아! (수확 보상: 240 꿈, 70 EXP)', emoji: '🍑', cropId: 'peach', needCare: 6, rewardKkum: 240, rewardExp: 70 },

    // --- 농장 돌보기 (물·햇빛·영양제) ---
    { id: 'care_water', category: 'care', name: '시원한 물', price: 10, minLevel: 1, desc: '과일이 쑥쑥 자라게 물을 줘요. (성장 +1)', emoji: '💧', carePower: 1 },
    { id: 'care_sun', category: 'care', name: '따뜻한 햇빛', price: 10, minLevel: 1, desc: '포근한 햇빛을 쬐어 줘요. (성장 +1)', emoji: '☀️', carePower: 1 },
    { id: 'care_nutri', category: 'care', name: '무지개 영양제', price: 25, minLevel: 2, desc: '한 번에 쑥쑥! 성장이 2단계 올라가요. (성장 +2)', emoji: '✨', carePower: 2 },

    // --- 농장 꾸미기 ---
    { id: 'fdecor_fence', category: 'farm_decor', name: '나무 울타리', price: 70, minLevel: 1, desc: '내 농장을 포근하게 감싸주는 나무 울타리!', emoji: '🪵' },
    { id: 'fdecor_sign', category: 'farm_decor', name: '무지개 팻말', price: 90, minLevel: 1, desc: '우리 농장의 예쁜 이름표 팻말이에요.', emoji: '🪧' },
    { id: 'fdecor_bee', category: 'farm_decor', name: '부지런한 꿀벌', price: 130, minLevel: 2, desc: '꽃가루를 나르는 귀여운 꿀벌 친구!', emoji: '🐝' },
    { id: 'fdecor_windmill', category: 'farm_decor', name: '빨간 풍차', price: 200, minLevel: 3, desc: '농장 뒤편에서 빙글빙글 도는 멋진 풍차!', emoji: '🏡' }
  ],

  INITIAL_STUDENTS: [
    { number: 1, name: '김소정', roleId: 'role_light_off' },
    { number: 2, name: '김수아', roleId: 'role_nurse' },
    { number: 3, name: '김율래', roleId: 'role_recycle_1' },
    { number: 4, name: '김지윤', roleId: 'role_recycle_2' },
    { number: 5, name: '배하은', roleId: 'role_recycle_3' },
    { number: 6, name: '서유나', roleId: 'role_clean_science' },
    { number: 7, name: '윤봄', roleId: 'role_clean_science' },
    { number: 8, name: '윤수연', roleId: 'role_clean_after' },
    { number: 9, name: '이민설', roleId: 'role_clean_after' },
    { number: 10, name: '임시은', roleId: 'role_broadcast' },
    { number: 11, name: '전효빈', roleId: 'role_delivery' },
    { number: 31, name: '김민수', roleId: 'role_delivery' },
    { number: 32, name: '김하율', roleId: 'role_window' },
    { number: 33, name: '김현준', roleId: 'role_window' },
    { number: 34, name: '백승재', roleId: 'role_sweep_hall' },
    { number: 35, name: '안승우', roleId: 'role_sweep_hall' },
    { number: 36, name: '안유준', roleId: 'role_sweep_front' },
    { number: 37, name: '오철호', roleId: 'role_sweep_back' },
    { number: 38, name: '왕선우', roleId: 'role_police' },
    { number: 39, name: '우서준', roleId: 'role_police' },
    { number: 40, name: '윤동훈', roleId: 'role_extra_1' },
    { number: 41, name: '조재한', roleId: 'role_extra_2' },
    { number: 42, name: '표지온', roleId: 'role_extra_3' }
  ].map((s) => ({
    id: `stu_${s.number}`,
    number: s.number,
    name: s.name,
    pin: '1234',
    kkum: 100,
    exp: 0,
    roleId: s.roleId,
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
      { id: `tx_init_${s.number}`, date: '2026-12-19 09:00', reason: '꿈나무 반 입학 축하금', amount: 100, balance: 100 }
    ]
  }))
};
