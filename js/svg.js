// 꿈나무 반 금융경제교실 - 고화질 일러스트 SVG 캐릭터 & 과일 농장 렌더러

(function () {
  let svgUid = 0;
  function nextUid() {
    svgUid += 1;
    return 'ksvg_' + svgUid + '_';
  }

  window.KKUM_SVG = {
    renderAvatar(equipped, size = 180) {
      const uid = nextUid();
      const eq = equipped || {};
      const bg = eq.bg || 'bg_meadow';
      const hair = eq.hair || 'hair_short';
      const face = eq.face || 'face_smile';
      const top = eq.top || 'top_basic';
      const bottom = eq.bottom || 'bottom_basic';
      const shoes = eq.shoes || 'shoes_basic';
      const hat = eq.hat || 'hat_none';
      const prop = eq.prop || 'prop_none';
      const pet = eq.pet || 'pet_none';

      // 공통 그라데이션 정의
      const defs = `
        <defs>
          <linearGradient id="${uid}skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE4C4"/>
            <stop offset="100%" stop-color="#F7C59F"/>
          </linearGradient>
          <linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7DD3FC"/>
            <stop offset="100%" stop-color="#E0F2FE"/>
          </linearGradient>
          <linearGradient id="${uid}meadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D9F99D"/>
            <stop offset="100%" stop-color="#BEF264"/>
          </linearGradient>
          <linearGradient id="${uid}sunset" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FB923C"/>
            <stop offset="55%" stop-color="#FDBA74"/>
            <stop offset="100%" stop-color="#FDE68A"/>
          </linearGradient>
          <linearGradient id="${uid}night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1E1B4B"/>
            <stop offset="100%" stop-color="#312E81"/>
          </linearGradient>
          <radialGradient id="${uid}cheek" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FB7185" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#FB7185" stop-opacity="0"/>
          </radialGradient>
        </defs>
      `;

      // 배경
      let bgSvg = '';
      if (bg === 'bg_sky') {
        bgSvg = `
          <rect width="200" height="200" fill="url(#${uid}sky)"/>
          <g fill="#FFFFFF" stroke="#2B1E1A" stroke-width="1.5">
            <rect x="26" y="32" width="38" height="16"/><rect x="34" y="24" width="22" height="10"/>
            <rect x="134" y="42" width="42" height="16"/><rect x="144" y="34" width="22" height="10"/>
          </g>
          <rect x="0" y="164" width="200" height="36" fill="#4ADE80"/>
          <rect x="0" y="176" width="200" height="24" fill="#22C55E"/>
          <line x1="0" y1="164" x2="200" y2="164" stroke="#2B1E1A" stroke-width="2"/>
        `;
      } else if (bg === 'bg_sunset') {
        bgSvg = `
          <rect width="200" height="200" fill="url(#${uid}sunset)"/>
          <rect x="140" y="28" width="32" height="32" fill="#FEF08A" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="0" y="164" width="200" height="36" fill="#15803D"/>
          <line x1="0" y1="164" x2="200" y2="164" stroke="#2B1E1A" stroke-width="2"/>
        `;
      } else if (bg === 'bg_star') {
        bgSvg = `
          <rect width="200" height="200" fill="url(#${uid}night)"/>
          <circle cx="156" cy="40" r="14" fill="#FEF08A"/>
          <circle cx="163" cy="36" r="12" fill="url(#${uid}night)"/>
          <g fill="#FEF08A">
            <rect x="30" y="28" width="4" height="4"/><rect x="64" y="20" width="4" height="4"/><rect x="110" y="26" width="5" height="5"/>
            <rect x="172" y="76" width="4" height="4"/><rect x="24" y="84" width="4" height="4"/>
          </g>
          <rect x="0" y="164" width="200" height="36" fill="#14532D"/>
          <line x1="0" y1="164" x2="200" y2="164" stroke="#2B1E1A" stroke-width="2"/>
        `;
      } else {
        bgSvg = `
          <rect width="200" height="200" fill="url(#${uid}meadow)"/>
          <rect x="148" y="22" width="30" height="30" fill="#FDE047" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="0" y="164" width="200" height="36" fill="#86EFAC"/>
          <rect x="0" y="176" width="200" height="24" fill="#4ADE80"/>
          <line x1="0" y1="164" x2="200" y2="164" stroke="#2B1E1A" stroke-width="2"/>
        `;
      }

      // 망토 뒤 레이어
      const capeBack = top === 'top_cape'
        ? `<path d="M68 108 L42 162 L158 162 L132 108 Z" fill="#F59E0B" stroke="#2B1E1A" stroke-width="2.5"/>`
        : '';

      // 뒷머리 레이어 (단발, 양갈래, 웨이브, 핑크)
      let hairBack = '';
      if (hair === 'hair_bob') {
        hairBack = `<rect x="60" y="60" width="80" height="48" rx="10" fill="#4A2C18" stroke="#2B1E1A" stroke-width="2.5"/>`;
      } else if (hair === 'hair_twin') {
        hairBack = `
          <rect x="44" y="68" width="18" height="44" rx="4" fill="#3B2314" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="138" y="68" width="18" height="44" rx="4" fill="#3B2314" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="52" y="64" width="10" height="8" fill="#FB7185" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="138" y="64" width="10" height="8" fill="#FB7185" stroke="#2B1E1A" stroke-width="2"/>
        `;
      } else if (hair === 'hair_blonde') {
        hairBack = `<rect x="56" y="58" width="88" height="54" rx="12" fill="#FACC15" stroke="#2B1E1A" stroke-width="2.5"/>`;
      } else if (hair === 'hair_pink') {
        hairBack = `<rect x="58" y="58" width="84" height="52" rx="12" fill="#F472B6" stroke="#2B1E1A" stroke-width="2.5"/>`;
      }

      // 앞머리 스타일
      let hairFront = '';
      if (hair === 'hair_blonde') {
        hairFront = `<path d="M64 74 Q64 36 100 36 Q136 36 136 74 Q124 58 112 60 Q100 50 88 60 Q76 58 64 74 Z" fill="#FACC15" stroke="#2B1E1A" stroke-width="2.5"/>`;
      } else if (hair === 'hair_pink') {
        hairFront = `<path d="M64 74 Q64 36 100 36 Q136 36 136 74 Q124 58 112 60 Q100 50 88 60 Q76 58 64 74 Z" fill="#F472B6" stroke="#2B1E1A" stroke-width="2.5"/>`;
      } else if (hair === 'hair_spiky') {
        hairFront = `<polygon points="62,74 68,42 82,52 94,32 106,50 120,34 132,54 138,74 122,58 100,62 78,58" fill="#1F2937" stroke="#2B1E1A" stroke-width="2.5"/>`;
      } else {
        hairFront = `<path d="M64 74 Q64 36 100 36 Q136 36 136 74 Q124 56 112 60 Q102 50 96 60 Q82 54 64 74 Z" fill="#4A2C18" stroke="#2B1E1A" stroke-width="2.5"/>`;
      }

      // 하의 (y: 140 ~ 166)
      let bottomSvg = '';
      if (bottom === 'bottom_jeans') {
        bottomSvg = `
          <rect x="76" y="140" width="21" height="26" fill="#2563EB" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="103" y="140" width="21" height="26" fill="#2563EB" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="76" y="140" width="48" height="7" fill="#1D4ED8" stroke="#2B1E1A" stroke-width="2"/>
        `;
      } else if (bottom === 'bottom_skirt') {
        bottomSvg = `
          <rect x="80" y="154" width="14" height="12" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="106" y="154" width="14" height="12" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2"/>
          <polygon points="74,140 126,140 134,158 66,158" fill="#EF4444" stroke="#2B1E1A" stroke-width="2.5"/>
          <line x1="86" y1="140" x2="82" y2="158" stroke="#FEF08A" stroke-width="2"/>
          <line x1="100" y1="140" x2="100" y2="158" stroke="#FEF08A" stroke-width="2"/>
          <line x1="114" y1="140" x2="118" y2="158" stroke="#FEF08A" stroke-width="2"/>
        `;
      } else if (bottom === 'bottom_overalls') {
        bottomSvg = `
          <rect x="76" y="140" width="21" height="26" fill="#3B82F6" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="103" y="140" width="21" height="26" fill="#3B82F6" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="76" y="114" width="48" height="32" fill="#3B82F6" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="80" y="108" width="8" height="12" fill="#2563EB" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="112" y="108" width="8" height="12" fill="#2563EB" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="82" y="122" width="4" height="4" fill="#FACC15"/>
          <rect x="114" y="122" width="4" height="4" fill="#FACC15"/>
        `;
      } else if (bottom === 'bottom_sport') {
        bottomSvg = `
          <rect x="76" y="140" width="21" height="26" fill="#1F2937" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="103" y="140" width="21" height="26" fill="#1F2937" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="78" y="142" width="4" height="22" fill="#FACC15"/>
          <rect x="118" y="142" width="4" height="22" fill="#FACC15"/>
        `;
      } else {
        // bottom_basic
        bottomSvg = `
          <rect x="80" y="152" width="14" height="14" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="106" y="152" width="14" height="14" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="76" y="140" width="22" height="15" fill="#92400E" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="102" y="140" width="22" height="15" fill="#92400E" stroke="#2B1E1A" stroke-width="2.5"/>
        `;
      }

      // 신발 (y: 166 ~ 180)
      let shoesSvg = '';
      if (shoes === 'shoes_red') {
        shoesSvg = `
          <rect x="73" y="166" width="24" height="12" rx="3" fill="#EF4444" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="103" y="166" width="24" height="12" rx="3" fill="#EF4444" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="73" y="174" width="24" height="4" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="1.5"/>
          <rect x="103" y="174" width="24" height="4" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="1.5"/>
        `;
      } else if (shoes === 'shoes_boots') {
        shoesSvg = `
          <rect x="74" y="158" width="22" height="20" rx="2" fill="#FACC15" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="104" y="158" width="22" height="20" rx="2" fill="#FACC15" stroke="#2B1E1A" stroke-width="2.5"/>
        `;
      } else if (shoes === 'shoes_ribbon') {
        shoesSvg = `
          <rect x="74" y="166" width="23" height="12" rx="3" fill="#FB7185" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="103" y="166" width="23" height="12" rx="3" fill="#FB7185" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="81" y="164" width="8" height="4" fill="#FFF1F2" stroke="#2B1E1A" stroke-width="1.2"/>
          <rect x="111" y="164" width="8" height="4" fill="#FFF1F2" stroke="#2B1E1A" stroke-width="1.2"/>
        `;
      } else if (shoes === 'shoes_wing') {
        shoesSvg = `
          <rect x="73" y="164" width="24" height="14" rx="3" fill="#F59E0B" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="103" y="164" width="24" height="14" rx="3" fill="#F59E0B" stroke="#2B1E1A" stroke-width="2.5"/>
          <polygon points="73,168 62,162 66,172" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="1.5"/>
          <polygon points="127,168 138,162 134,172" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="1.5"/>
        `;
      } else {
        shoesSvg = `
          <rect x="74" y="166" width="23" height="12" rx="3" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="103" y="166" width="23" height="12" rx="3" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="74" y="174" width="23" height="4" fill="#94A3B8" stroke="#2B1E1A" stroke-width="1.5"/>
          <rect x="103" y="174" width="23" height="4" fill="#94A3B8" stroke="#2B1E1A" stroke-width="1.5"/>
        `;
      }

      // 상의 (y: 108 ~ 142) — 멜빵바지 착용 시 멜빵 아래 레이어
      let topSvg = '';
      if (top === 'top_stripe') {
        topSvg = `
          <rect x="72" y="108" width="56" height="34" rx="4" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="74" y="116" width="52" height="5" fill="#3B82F6"/>
          <rect x="74" y="126" width="52" height="5" fill="#3B82F6"/>
          <rect x="74" y="136" width="52" height="4" fill="#3B82F6"/>
        `;
      } else if (top === 'top_farmer') {
        topSvg = `
          <rect x="72" y="108" width="56" height="34" rx="4" fill="#FDE68A" stroke="#2B1E1A" stroke-width="2.5"/>
          <line x1="86" y1="108" x2="86" y2="142" stroke="#F59E0B" stroke-width="3"/>
          <line x1="114" y1="108" x2="114" y2="142" stroke="#F59E0B" stroke-width="3"/>
          <line x1="72" y1="124" x2="128" y2="124" stroke="#F59E0B" stroke-width="3"/>
        `;
      } else if (top === 'top_hoodie') {
        topSvg = `
          <rect x="70" y="108" width="60" height="34" rx="5" fill="#FB7185" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="86" y="124" width="28" height="14" rx="3" fill="#F43F5E" stroke="#2B1E1A" stroke-width="1.5"/>
          <line x1="94" y1="112" x2="94" y2="122" stroke="#FFF1F2" stroke-width="2"/>
          <line x1="106" y1="112" x2="106" y2="122" stroke="#FFF1F2" stroke-width="2"/>
        `;
      } else if (top === 'top_school') {
        topSvg = `
          <rect x="72" y="108" width="56" height="34" rx="4" fill="#1E3A8A" stroke="#2B1E1A" stroke-width="2.5"/>
          <polygon points="90,108 100,122 110,108" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="1.5"/>
          <rect x="97" y="114" width="6" height="12" fill="#EF4444"/>
        `;
      } else if (top === 'top_cape') {
        topSvg = `
          <rect x="72" y="108" width="56" height="34" rx="4" fill="#1D4ED8" stroke="#2B1E1A" stroke-width="2.5"/>
          <polygon points="100,115 103,122 110,122 104,126 106,133 100,129 94,133 96,126 90,122 97,122" fill="#FACC15" stroke="#2B1E1A" stroke-width="1"/>
        `;
      } else {
        topSvg = `
          <rect x="72" y="108" width="56" height="34" rx="4" fill="#22C55E" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="91" y="116" width="18" height="16" rx="9" fill="#DCFCE7"/>
          <text x="100" y="129" text-anchor="middle" font-size="11">🌱</text>
        `;
      }

      // 표정 (머리 중심 y: 74)
      let faceSvg = '';
      if (face === 'face_wink') {
        faceSvg = `
          <rect x="82" y="70" width="6" height="8" fill="#1F2937"/>
          <rect x="83" y="71" width="2" height="2" fill="#FFFFFF"/>
          <path d="M108 74 Q114 68 120 74" fill="none" stroke="#1F2937" stroke-width="3" stroke-linecap="square"/>
          <circle cx="75" cy="84" r="7" fill="url(#${uid}cheek)"/>
          <circle cx="125" cy="84" r="7" fill="url(#${uid}cheek)"/>
          <path d="M91 88 Q100 96 109 88" fill="none" stroke="#9A3412" stroke-width="2.8"/>
        `;
      } else if (face === 'face_star') {
        faceSvg = `
          <text x="84" y="79" text-anchor="middle" font-size="12">✨</text>
          <text x="116" y="79" text-anchor="middle" font-size="12">✨</text>
          <circle cx="75" cy="84" r="7" fill="url(#${uid}cheek)"/>
          <circle cx="125" cy="84" r="7" fill="url(#${uid}cheek)"/>
          <path d="M90 88 Q100 98 110 88" fill="#FB7185" stroke="#2B1E1A" stroke-width="2"/>
        `;
      } else if (face === 'face_cool') {
        faceSvg = `
          <rect x="72" y="67" width="24" height="14" rx="2" fill="#111827" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="104" y="67" width="24" height="14" rx="2" fill="#111827" stroke="#2B1E1A" stroke-width="2"/>
          <line x1="96" y1="72" x2="104" y2="72" stroke="#111827" stroke-width="3"/>
          <path d="M91 89 Q102 95 111 87" fill="none" stroke="#9A3412" stroke-width="2.8"/>
        `;
      } else {
        faceSvg = `
          <rect x="82" y="70" width="6" height="8" fill="#1F2937"/>
          <rect x="112" y="70" width="6" height="8" fill="#1F2937"/>
          <rect x="83" y="71" width="2" height="2" fill="#FFFFFF"/>
          <rect x="113" y="71" width="2" height="2" fill="#FFFFFF"/>
          <circle cx="75" cy="84" r="7" fill="url(#${uid}cheek)"/>
          <circle cx="125" cy="84" r="7" fill="url(#${uid}cheek)"/>
          <path d="M91 88 Q100 96 109 88" fill="none" stroke="#9A3412" stroke-width="2.8"/>
        `;
      }

      // 모자·안경
      let hatSvg = '';
      if (hat === 'hat_sprout') {
        hatSvg = `
          <path d="M100 38 L100 22" stroke="#15803D" stroke-width="3.5"/>
          <rect x="84" y="16" width="14" height="8" rx="3" fill="#4ADE80" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="102" y="18" width="14" height="8" rx="3" fill="#22C55E" stroke="#2B1E1A" stroke-width="2"/>
        `;
      } else if (hat === 'hat_glasses') {
        hatSvg = `
          <circle cx="85" cy="74" r="11" fill="rgba(255,255,255,0.25)" stroke="#2B1E1A" stroke-width="3"/>
          <circle cx="115" cy="74" r="11" fill="rgba(255,255,255,0.25)" stroke="#2B1E1A" stroke-width="3"/>
          <line x1="96" y1="74" x2="104" y2="74" stroke="#2B1E1A" stroke-width="3"/>
        `;
      } else if (hat === 'hat_straw') {
        hatSvg = `
          <ellipse cx="100" cy="44" rx="46" ry="9" fill="#FDE047" stroke="#2B1E1A" stroke-width="2.5"/>
          <path d="M72 42 Q76 18 100 18 Q124 18 128 42 Z" fill="#FACC15" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="73" y="36" width="54" height="5" fill="#EF4444"/>
        `;
      } else if (hat === 'hat_berry') {
        hatSvg = `
          <path d="M68 46 Q72 20 100 20 Q128 20 132 46 Z" fill="#F43F5E" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="68" y="42" width="64" height="6" fill="#E11D48" stroke="#2B1E1A" stroke-width="2"/>
          <path d="M94 20 L100 12 L106 20 Z" fill="#22C55E" stroke="#2B1E1A" stroke-width="1.5"/>
        `;
      } else if (hat === 'hat_crown') {
        hatSvg = `
          <polygon points="75,42 78,16 91,29 100,12 109,29 122,16 125,42" fill="#FACC15" stroke="#2B1E1A" stroke-width="2.5"/>
          <circle cx="100" cy="32" r="3.5" fill="#EF4444"/>
        `;
      }

      // 손 소품
      let propSvg = '';
      if (prop === 'prop_can') {
        propSvg = `
          <rect x="136" y="122" width="22" height="17" fill="#38BDF8" stroke="#2B1E1A" stroke-width="2.2"/>
          <path d="M136 128 L124 118" stroke="#0284C7" stroke-width="4"/>
        `;
      } else if (prop === 'prop_basket') {
        propSvg = `
          <path d="M132 126 L162 126 L156 146 L138 146 Z" fill="#D97706" stroke="#2B1E1A" stroke-width="2.2"/>
          <circle cx="142" cy="123" r="5" fill="#EF4444" stroke="#2B1E1A" stroke-width="1.5"/>
          <circle cx="152" cy="123" r="5" fill="#F97316" stroke="#2B1E1A" stroke-width="1.5"/>
        `;
      } else if (prop === 'prop_wand') {
        propSvg = `
          <line x1="142" y1="148" x2="156" y2="108" stroke="#9333EA" stroke-width="4"/>
          <polygon points="157,97 160,105 168,105 162,110 164,118 157,113 150,118 152,110 146,105 154,105" fill="#FDE047" stroke="#2B1E1A" stroke-width="1.8"/>
        `;
      }

      // 반려동물
      let petSvg = '';
      if (pet === 'pet_chick') {
        petSvg = `
          <g transform="translate(14, 144)">
            <rect x="8" y="16" width="22" height="18" rx="4" fill="#FDE047" stroke="#2B1E1A" stroke-width="2"/>
            <rect x="10" y="4" width="18" height="15" rx="4" fill="#FEF08A" stroke="#2B1E1A" stroke-width="2"/>
            <rect x="14" y="9" width="3" height="3" fill="#1F2937"/><rect x="21" y="9" width="3" height="3" fill="#1F2937"/>
            <rect x="17" y="12" width="4" height="3" fill="#F97316"/>
          </g>
        `;
      } else if (pet === 'pet_bunny') {
        petSvg = `
          <g transform="translate(14, 138)">
            <rect x="11" y="0" width="6" height="14" rx="2" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="2"/>
            <rect x="21" y="0" width="6" height="14" rx="2" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="2"/>
            <rect x="8" y="24" width="22" height="16" rx="4" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="2"/>
            <rect x="9" y="11" width="20" height="15" rx="4" fill="#FFFFFF" stroke="#2B1E1A" stroke-width="2"/>
            <rect x="14" y="16" width="3" height="3" fill="#1F2937"/><rect x="21" y="16" width="3" height="3" fill="#1F2937"/>
          </g>
        `;
      } else if (pet === 'pet_dog') {
        petSvg = `
          <g transform="translate(14, 140)">
            <rect x="8" y="22" width="24" height="16" rx="4" fill="#D97706" stroke="#2B1E1A" stroke-width="2"/>
            <rect x="9" y="8" width="22" height="17" rx="4" fill="#F59E0B" stroke="#2B1E1A" stroke-width="2"/>
            <rect x="14" y="13" width="3" height="3" fill="#1F2937"/><rect x="23" y="13" width="3" height="3" fill="#1F2937"/>
            <rect x="18" y="17" width="4" height="3" fill="#1F2937"/>
          </g>
        `;
      }

      return `
        <svg width="${size}" height="${size}" viewBox="0 0 200 200" shape-rendering="crispEdges" class="avatar-svg" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          ${bgSvg}
          ${capeBack}
          ${hairBack}
          <!-- 팔 -->
          <rect x="56" y="112" width="16" height="24" rx="3" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="128" y="112" width="16" height="24" rx="3" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2.5"/>
          <!-- 신발 & 하의 & 상의 -->
          ${shoesSvg}
          ${topSvg}
          ${bottomSvg}
          <!-- 목 & 귀 & 머리 -->
          <rect x="92" y="100" width="16" height="10" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="58" y="68" width="10" height="14" rx="2" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2"/>
          <rect x="132" y="68" width="10" height="14" rx="2" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2"/>
          <circle cx="100" cy="74" r="35" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="3"/>
          ${hairFront}
          ${faceSvg}
          ${hatSvg}
          ${propSvg}
          ${petSvg}
        </svg>
      `;
    },

    // 작물 성장 단계 정보
    getCropStage(plot, seedItem) {
      if (!plot || !plot.cropItemId || !seedItem) {
        return { label: '빈 밭', percent: 0, ready: false, stage: 'empty' };
      }
      const p = plot.progress;
      const n = plot.needCare || 3;
      const percent = Math.min(100, Math.round((p / n) * 100));
      if (p >= n) return { label: '수확 가능!', percent: 100, ready: true, stage: 'ripe' };
      if (p === 0) return { label: '씨앗 심음', percent, ready: false, stage: 'seed' };
      if (p < Math.ceil(n / 2)) return { label: '새싹 자람', percent, ready: false, stage: 'sprout' };
      return { label: '꽃 피는 중', percent, ready: false, stage: 'bloom' };
    },

    // 리얼한 일러스트 농장 작물 SVG
    renderCropSvg(plot, seedItem, size = 108) {
      const uid = nextUid();
      const info = this.getCropStage(plot, seedItem);
      const cropId = seedItem ? seedItem.cropId : 'empty';

      const soilBase = `
        <defs>
          <linearGradient id="${uid}soil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#92400E"/>
            <stop offset="100%" stop-color="#5C2808"/>
          </linearGradient>
        </defs>
        <!-- 비옥한 밭 두둑 -->
        <ellipse cx="60" cy="96" rx="48" ry="14" fill="url(#${uid}soil)"/>
        <ellipse cx="60" cy="93" rx="42" ry="9" fill="#B45309" opacity="0.55"/>
        <circle cx="34" cy="96" r="2" fill="#451A03" opacity="0.5"/>
        <circle cx="82" cy="98" r="2.2" fill="#451A03" opacity="0.5"/>
        <circle cx="58" cy="100" r="1.8" fill="#451A03" opacity="0.5"/>
      `;

      let plantSvg = '';
      if (info.stage === 'empty') {
        plantSvg = `
          <path d="M28 92 Q60 86 92 92" fill="none" stroke="#78350F" stroke-width="2" stroke-dasharray="4 4"/>
        `;
      } else if (info.stage === 'seed') {
        plantSvg = `
          <ellipse cx="60" cy="86" rx="8" ry="5.5" fill="#D97706" stroke="#78350F" stroke-width="1.5"/>
          <path d="M60 81 Q61 73 66 70" fill="none" stroke="#4ADE80" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="68" cy="69" rx="4" ry="2.2" transform="rotate(-25 68 69)" fill="#22C55E"/>
        `;
      } else if (info.stage === 'sprout') {
        plantSvg = `
          <path d="M60 91 Q58 68 60 52" fill="none" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/>
          <path d="M59 64 Q40 52 34 62 Q43 74 59 64 Z" fill="#4ADE80" stroke="#15803D" stroke-width="1.5"/>
          <path d="M61 58 Q80 46 86 56 Q77 68 61 58 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
          <circle cx="43" cy="60" r="2" fill="#E0F2FE"/>
        `;
      } else if (info.stage === 'bloom') {
        plantSvg = `
          <path d="M60 92 Q58 65 60 40" fill="none" stroke="#15803D" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M60 72 Q36 62 32 74 Q45 84 60 72 Z" fill="#22C55E" stroke="#166534" stroke-width="1.5"/>
          <path d="M60 68 Q84 58 88 70 Q75 80 60 68 Z" fill="#4ADE80" stroke="#166534" stroke-width="1.5"/>
          <!-- 꽃봉오리 & 핀 꽃 -->
          <g transform="translate(46, 42)">
            <circle cx="0" cy="-6" r="5" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1"/>
            <circle cx="6" cy="-1" r="5" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1"/>
            <circle cx="-6" cy="-1" r="5" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1"/>
            <circle cx="4" cy="5" r="5" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1"/>
            <circle cx="-4" cy="5" r="5" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1"/>
            <circle cx="0" cy="0" r="4" fill="#FACC15"/>
          </g>
          <g transform="translate(74, 48) scale(0.8)">
            <circle cx="0" cy="-6" r="5" fill="#FFFFFF" stroke="#FDE047" stroke-width="1"/>
            <circle cx="6" cy="-1" r="5" fill="#FFFFFF" stroke="#FDE047" stroke-width="1"/>
            <circle cx="-6" cy="-1" r="5" fill="#FFFFFF" stroke="#FDE047" stroke-width="1"/>
            <circle cx="4" cy="5" r="5" fill="#FFFFFF" stroke="#FDE047" stroke-width="1"/>
            <circle cx="-4" cy="5" r="5" fill="#FFFFFF" stroke="#FDE047" stroke-width="1"/>
            <circle cx="0" cy="0" r="4" fill="#F59E0B"/>
          </g>
        `;
      } else {
        // ripe: 과일 종류별 리얼 SVG
        const bush = `
          <path d="M60 92 L60 44" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="42" cy="64" rx="18" ry="12" fill="#22C55E" stroke="#166534" stroke-width="1.5"/>
          <ellipse cx="78" cy="64" rx="18" ry="12" fill="#22C55E" stroke="#166534" stroke-width="1.5"/>
          <ellipse cx="60" cy="48" rx="20" ry="14" fill="#4ADE80" stroke="#166534" stroke-width="1.5"/>
        `;
        if (cropId === 'strawberry') {
          plantSvg = `
            ${bush}
            <g transform="translate(36, 48)">
              <path d="M12 4 C4 4 2 16 12 25 C22 16 20 4 12 4 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="1.4"/>
              <path d="M6 5 L12 0 L18 5 Q12 8 6 5 Z" fill="#16A34A"/>
              <circle cx="9" cy="11" r="1" fill="#FEF08A"/><circle cx="15" cy="12" r="1" fill="#FEF08A"/><circle cx="12" cy="18" r="1" fill="#FEF08A"/>
            </g>
            <g transform="translate(62, 52)">
              <path d="M12 4 C4 4 2 16 12 25 C22 16 20 4 12 4 Z" fill="#DC2626" stroke="#991B1B" stroke-width="1.4"/>
              <path d="M6 5 L12 0 L18 5 Q12 8 6 5 Z" fill="#16A34A"/>
              <circle cx="9" cy="11" r="1" fill="#FEF08A"/><circle cx="15" cy="12" r="1" fill="#FEF08A"/><circle cx="12" cy="18" r="1" fill="#FEF08A"/>
            </g>
          `;
        } else if (cropId === 'apple') {
          plantSvg = `
            ${bush}
            <circle cx="46" cy="58" r="13" fill="#EF4444" stroke="#B91C1C" stroke-width="1.5"/>
            <ellipse cx="42" cy="53" rx="3.5" ry="2" transform="rotate(-30 42 53)" fill="#FCA5A5" opacity="0.8"/>
            <path d="M46 45 L48 39" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="74" cy="54" r="14" fill="#DC2626" stroke="#991B1B" stroke-width="1.5"/>
            <ellipse cx="69" cy="49" rx="4" ry="2.2" transform="rotate(-30 69 49)" fill="#FCA5A5" opacity="0.8"/>
            <path d="M74 40 L76 34" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>
          `;
        } else if (cropId === 'tangerine') {
          plantSvg = `
            ${bush}
            <circle cx="45" cy="58" r="12" fill="#F97316" stroke="#C2410C" stroke-width="1.5"/>
            <circle cx="41" cy="53" r="3" fill="#FED7AA" opacity="0.7"/>
            <circle cx="74" cy="55" r="13" fill="#FB923C" stroke="#C2410C" stroke-width="1.5"/>
            <circle cx="70" cy="50" r="3.2" fill="#FED7AA" opacity="0.7"/>
            <circle cx="60" cy="68" r="11" fill="#F97316" stroke="#C2410C" stroke-width="1.5"/>
          `;
        } else if (cropId === 'grape') {
          plantSvg = `
            ${bush}
            <g fill="#9333EA" stroke="#6B21A8" stroke-width="1.2">
              <circle cx="52" cy="50" r="6"/><circle cx="62" cy="50" r="6"/><circle cx="72" cy="50" r="6"/>
              <circle cx="56" cy="59" r="6"/><circle cx="67" cy="59" r="6"/>
              <circle cx="61.5" cy="68" r="6"/>
            </g>
            <circle cx="50" cy="48" r="1.8" fill="#E9D5FF"/>
            <circle cx="60" cy="57" r="1.8" fill="#E9D5FF"/>
          `;
        } else {
          // peach
          plantSvg = `
            ${bush}
            <g transform="translate(36, 44)">
              <path d="M16 4 C6 4 2 16 16 28 C30 16 26 4 16 4 Z" fill="#FDA4AF" stroke="#E11D48" stroke-width="1.5"/>
              <ellipse cx="11" cy="12" rx="3.5" ry="2" transform="rotate(-30 11 12)" fill="#FFF1F2" opacity="0.8"/>
            </g>
            <g transform="translate(60, 48)">
              <path d="M16 4 C6 4 2 16 16 28 C30 16 26 4 16 4 Z" fill="#FDBA74" stroke="#EA580C" stroke-width="1.5"/>
              <ellipse cx="11" cy="12" rx="3.5" ry="2" transform="rotate(-30 11 12)" fill="#FFF7ED" opacity="0.8"/>
            </g>
          `;
        }
        // 수확 반짝이
        plantSvg += `
          <text x="90" y="34" font-size="16">✨</text>
          <text x="20" y="42" font-size="13">✨</text>
        `;
      }

      return `
        <svg width="${size}" height="${size}" viewBox="0 0 120 115" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
          ${soilBase}
          ${plantSvg}
        </svg>
      `;
    },

    // 농장 전체 배경 및 꾸미기 아이템 실시간 시각화
    renderFarmScene(student) {
      const uid = nextUid();
      const decors = student.activeFarmDecors || [];
      const hasFence = decors.includes('fdecor_fence');
      const hasSign = decors.includes('fdecor_sign');
      const hasBee = decors.includes('fdecor_bee');
      const hasWindmill = decors.includes('fdecor_windmill');

      return `
        <svg viewBox="0 0 760 150" shape-rendering="crispEdges" class="farm-scene-svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${uid}fsky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#5BB5FF"/>
              <stop offset="100%" stop-color="#BEE7FF"/>
            </linearGradient>
          </defs>
          <rect width="760" height="150" fill="url(#${uid}fsky)"/>
          <!-- 픽셀 햇님 & 구름 -->
          <rect x="668" y="16" width="40" height="40" fill="#FDE047" stroke="#2B1E1A" stroke-width="3"/>
          <g fill="#FFFFFF" stroke="#2B1E1A" stroke-width="2">
            <rect x="92" y="28" width="60" height="22"/>
            <rect x="106" y="18" width="32" height="14"/>
            <rect x="396" y="22" width="52" height="18"/>
            <rect x="408" y="14" width="28" height="10"/>
          </g>
          <!-- 픽셀 초록 언덕 -->
          <rect x="0" y="102" width="760" height="48" fill="#4ADE80"/>
          <rect x="0" y="122" width="760" height="28" fill="#22C55E"/>
          <line x1="0" y1="102" x2="760" y2="102" stroke="#2B1E1A" stroke-width="3"/>

          <!-- 풍차 -->
          ${hasWindmill ? `
            <g transform="translate(570, 32)">
              <polygon points="18,86 28,22 46,22 56,86" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
              <polygon points="24,22 37,6 50,22" fill="#DC2626"/>
              <rect x="31" y="64" width="12" height="22" rx="6" fill="#78350F"/>
              <g transform="translate(37, 26)">
                <line x1="-26" y1="0" x2="26" y2="0" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
                <line x1="0" y1="-26" x2="0" y2="26" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
                <circle cx="0" cy="0" r="4" fill="#FACC15"/>
              </g>
            </g>
          ` : ''}

          <!-- 나무 울타리 -->
          ${hasFence ? `
            <g fill="#D97706" stroke="#92400E" stroke-width="1.5">
              <rect x="24" y="106" width="12" height="36" rx="3"/>
              <rect x="56" y="106" width="12" height="36" rx="3"/>
              <rect x="88" y="106" width="12" height="36" rx="3"/>
              <rect x="120" y="106" width="12" height="36" rx="3"/>
              <rect x="18" y="116" width="122" height="6" rx="2" fill="#F59E0B"/>
              <rect x="18" y="130" width="122" height="6" rx="2" fill="#F59E0B"/>
            </g>
          ` : ''}

          <!-- 무지개 팻말 -->
          ${hasSign ? `
            <g transform="translate(175, 76)">
              <rect x="38" y="34" width="8" height="36" fill="#92400E"/>
              <rect x="0" y="4" width="86" height="34" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
              <text x="43" y="25" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">${student.name} 농장</text>
            </g>
          ` : ''}

          <!-- 부지런한 꿀벌 -->
          ${hasBee ? `
            <g transform="translate(330, 52)">
              <ellipse cx="14" cy="10" rx="10" ry="7" fill="#FACC15" stroke="#1F2937" stroke-width="1.5"/>
              <line x1="11" y1="4" x2="11" y2="16" stroke="#1F2937" stroke-width="2.5"/>
              <line x1="17" y1="4" x2="17" y2="16" stroke="#1F2937" stroke-width="2.5"/>
              <ellipse cx="12" cy="2" rx="5" ry="3.5" fill="#E0F2FE" stroke="#93C5FD" stroke-width="1"/>
            </g>
          ` : ''}
        </svg>
      `;
    }
  };
})();
