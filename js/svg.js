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
      const outfit = eq.outfit || 'outfit_basic';
      const face = eq.face || 'face_smile';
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
          <linearGradient id="${uid}hair" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#4A2C18"/>
            <stop offset="100%" stop-color="#2B170B"/>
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
          <rect width="200" height="200" rx="28" fill="url(#${uid}sky)"/>
          <g fill="#FFFFFF" opacity="0.92">
            <circle cx="42" cy="46" r="15"/><circle cx="58" cy="42" r="18"/><circle cx="74" cy="48" r="13"/>
            <circle cx="144" cy="58" r="14"/><circle cx="160" cy="54" r="18"/><circle cx="174" cy="60" r="12"/>
          </g>
          <path d="M0 164 Q55 144 115 160 T200 156 L200 200 L0 200 Z" fill="#4ADE80"/>
          <path d="M0 174 Q100 158 200 172 L200 200 L0 200 Z" fill="#22C55E"/>
        `;
      } else if (bg === 'bg_sunset') {
        bgSvg = `
          <rect width="200" height="200" rx="28" fill="url(#${uid}sunset)"/>
          <circle cx="152" cy="56" r="24" fill="#FEF08A" opacity="0.9"/>
          <circle cx="152" cy="56" r="32" fill="#FEF08A" opacity="0.28"/>
          <path d="M0 162 Q95 138 200 162 L200 200 L0 200 Z" fill="#15803D"/>
          <path d="M0 174 Q105 156 200 176 L200 200 L0 200 Z" fill="#166534"/>
        `;
      } else if (bg === 'bg_star') {
        bgSvg = `
          <rect width="200" height="200" rx="28" fill="url(#${uid}night)"/>
          <circle cx="156" cy="44" r="16" fill="#FEF08A"/>
          <circle cx="163" cy="40" r="14" fill="url(#${uid}night)"/>
          <g fill="#FEF08A">
            <circle cx="34" cy="34" r="2.2"/><circle cx="64" cy="24" r="1.8"/><circle cx="110" cy="30" r="2.5"/>
            <circle cx="176" cy="82" r="2"/><circle cx="28" cy="88" r="2.2"/><circle cx="168" cy="118" r="1.8"/>
          </g>
          <path d="M0 166 Q100 148 200 166 L200 200 L0 200 Z" fill="#14532D"/>
        `;
      } else {
        bgSvg = `
          <rect width="200" height="200" rx="28" fill="url(#${uid}meadow)"/>
          <circle cx="160" cy="40" r="19" fill="#FDE047" opacity="0.92"/>
          <circle cx="160" cy="40" r="26" fill="#FDE047" opacity="0.25"/>
          <path d="M0 162 Q55 144 120 158 T200 156 L200 200 L0 200 Z" fill="#86EFAC"/>
          <path d="M0 174 Q100 160 200 174 L200 200 L0 200 Z" fill="#4ADE80"/>
        `;
      }

      // 망토 뒤 레이어
      const capeBack = outfit === 'outfit_cape'
        ? `<path d="M64 122 L38 186 Q100 194 162 186 L136 122 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
           <path d="M68 124 L48 182 Q100 188 152 182 L132 124 Z" fill="#FBBF24" opacity="0.5"/>`
        : '';

      // 의상
      let outfitSvg = '';
      if (outfit === 'outfit_farmer') {
        outfitSvg = `
          <path d="M66 130 Q66 120 78 120 L122 120 Q134 120 134 130 L136 184 L64 184 Z" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
          <path d="M72 138 L128 138 L132 184 L68 184 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5"/>
          <rect x="76" y="120" width="10" height="22" rx="3" fill="#2563EB"/>
          <rect x="114" y="120" width="10" height="22" rx="3" fill="#2563EB"/>
          <circle cx="81" cy="142" r="3.2" fill="#FACC15" stroke="#B45309" stroke-width="1"/>
          <circle cx="119" cy="142" r="3.2" fill="#FACC15" stroke="#B45309" stroke-width="1"/>
          <rect x="86" y="150" width="28" height="20" rx="5" fill="#2563EB" stroke="#93C5FD" stroke-width="1.2" stroke-dasharray="3 2"/>
        `;
      } else if (outfit === 'outfit_hoodie') {
        outfitSvg = `
          <path d="M64 130 Q64 118 80 118 L120 118 Q136 118 136 130 L138 184 L62 184 Z" fill="#FB7185" stroke="#E11D48" stroke-width="1.5"/>
          <path d="M78 120 Q100 138 122 120" fill="#F43F5E" stroke="#FFF1F2" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="92" y1="128" x2="90" y2="144" stroke="#FFF1F2" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="108" y1="128" x2="110" y2="144" stroke="#FFF1F2" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M78 152 L122 152 L118 176 L82 176 Z" fill="#F43F5E" stroke="#FDA4AF" stroke-width="1.2"/>
          <!-- 미니 딸기 패치 -->
          <path d="M100 158 C95 158 94 164 100 170 C106 164 105 158 100 158 Z" fill="#EF4444"/>
          <path d="M97 158 L100 155 L103 158" fill="none" stroke="#4ADE80" stroke-width="2"/>
        `;
      } else if (outfit === 'outfit_cape') {
        outfitSvg = `
          <path d="M66 130 Q66 120 78 120 L122 120 Q134 120 134 130 L136 184 L64 184 Z" fill="#1D4ED8" stroke="#1E3A8A" stroke-width="1.5"/>
          <path d="M76 120 L100 132 L124 120" fill="none" stroke="#FACC15" stroke-width="3"/>
          <polygon points="100,138 104,147 114,147 106,153 109,162 100,156 91,162 94,153 86,147 96,147" fill="#FACC15" stroke="#B45309" stroke-width="1"/>
        `;
      } else {
        outfitSvg = `
          <path d="M66 130 Q66 120 78 120 L122 120 Q134 120 134 130 L136 184 L64 184 Z" fill="#22C55E" stroke="#16A34A" stroke-width="1.5"/>
          <path d="M84 120 Q100 131 116 120" fill="none" stroke="#DCFCE7" stroke-width="3" stroke-linecap="round"/>
          <circle cx="100" cy="150" r="12" fill="#DCFCE7"/>
          <path d="M100 157 L100 146 M100 150 Q94 146 93 142 Q98 142 100 148 M100 149 Q106 145 107 141 Q102 141 100 147" fill="#22C55E" stroke="#15803D" stroke-width="1.4" stroke-linecap="round"/>
        `;
      }

      // 표정
      let faceSvg = '';
      if (face === 'face_wink') {
        faceSvg = `
          <ellipse cx="84" cy="86" rx="4.8" ry="5.5" fill="#1F2937"/>
          <circle cx="82.5" cy="84" r="1.8" fill="#FFFFFF"/>
          <path d="M108 86 Q115 79 122 86" fill="none" stroke="#1F2937" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="75" cy="96" r="8" fill="url(#${uid}cheek)"/>
          <circle cx="125" cy="96" r="8" fill="url(#${uid}cheek)"/>
          <path d="M90 101 Q100 111 110 101" fill="none" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>
        `;
      } else if (face === 'face_star') {
        faceSvg = `
          <ellipse cx="84" cy="86" rx="5.5" ry="6.2" fill="#1E1B4B"/>
          <ellipse cx="116" cy="86" rx="5.5" ry="6.2" fill="#1E1B4B"/>
          <polygon points="84,81 85.4,84.4 89,84.8 86.2,87 87,90.5 84,88.6 81,90.5 81.8,87 79,84.8 82.6,84.4" fill="#FEF08A"/>
          <polygon points="116,81 117.4,84.4 121,84.8 118.2,87 119,90.5 116,88.6 113,90.5 113.8,87 111,84.8 114.6,84.4" fill="#FEF08A"/>
          <circle cx="75" cy="97" r="8" fill="url(#${uid}cheek)"/>
          <circle cx="125" cy="97" r="8" fill="url(#${uid}cheek)"/>
          <path d="M89 101 Q100 113 111 101" fill="#FB7185" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
        `;
      } else if (face === 'face_cool') {
        faceSvg = `
          <rect x="70" y="78" width="26" height="16" rx="6" fill="#111827" stroke="#374151" stroke-width="1.5"/>
          <rect x="104" y="78" width="26" height="16" rx="6" fill="#111827" stroke="#374151" stroke-width="1.5"/>
          <line x1="96" y1="84" x2="104" y2="84" stroke="#111827" stroke-width="3"/>
          <line x1="74" y1="82" x2="82" y2="82" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round"/>
          <line x1="108" y1="82" x2="116" y2="82" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round"/>
          <path d="M91 103 Q102 109 112 100" fill="none" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>
        `;
      } else {
        faceSvg = `
          <ellipse cx="84" cy="86" rx="4.8" ry="5.5" fill="#1F2937"/>
          <ellipse cx="116" cy="86" rx="4.8" ry="5.5" fill="#1F2937"/>
          <circle cx="82.5" cy="84" r="1.8" fill="#FFFFFF"/>
          <circle cx="114.5" cy="84" r="1.8" fill="#FFFFFF"/>
          <circle cx="75" cy="96" r="8" fill="url(#${uid}cheek)"/>
          <circle cx="125" cy="96" r="8" fill="url(#${uid}cheek)"/>
          <path d="M90 101 Q100 110 110 101" fill="none" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>
        `;
      }

      // 모자
      let hatSvg = '';
      if (hat === 'hat_sprout') {
        hatSvg = `
          <path d="M100 48 Q100 31 93 23" fill="none" stroke="#15803D" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M94 25 Q78 16 74 26 Q82 34 94 25 Z" fill="#4ADE80" stroke="#16A34A" stroke-width="1.3"/>
          <path d="M97 29 Q113 18 119 27 Q110 37 97 29 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.3"/>
          <circle cx="82" cy="24" r="1.8" fill="#FFFFFF" opacity="0.8"/>
        `;
      } else if (hat === 'hat_straw') {
        hatSvg = `
          <ellipse cx="100" cy="54" rx="48" ry="11" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
          <path d="M70 52 Q74 23 100 23 Q126 23 130 52 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
          <path d="M72 44 L128 44 L129 50 L71 50 Z" fill="#EF4444"/>
          <path d="M80 33 Q100 30 120 33" fill="none" stroke="#EAB308" stroke-width="1.5" stroke-dasharray="3 3"/>
        `;
      } else if (hat === 'hat_berry') {
        hatSvg = `
          <path d="M66 56 Q70 25 100 25 Q130 25 134 56 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="1.5"/>
          <ellipse cx="100" cy="56" rx="35" ry="6.5" fill="#E11D48"/>
          <circle cx="86" cy="40" r="1.8" fill="#FEF08A"/>
          <circle cx="102" cy="34" r="1.8" fill="#FEF08A"/>
          <circle cx="115" cy="43" r="1.8" fill="#FEF08A"/>
          <path d="M93 26 L100 17 L107 26 Q100 29 93 26 Z" fill="#22C55E" stroke="#15803D" stroke-width="1"/>
        `;
      } else if (hat === 'hat_crown') {
        hatSvg = `
          <polygon points="73,53 77,23 91,37 100,18 109,37 123,23 127,53" fill="#FACC15" stroke="#B45309" stroke-width="2" stroke-linejoin="round"/>
          <rect x="73" y="48" width="54" height="6" rx="2" fill="#F59E0B"/>
          <circle cx="100" cy="40" r="4.5" fill="#EF4444" stroke="#FFF" stroke-width="1"/>
          <circle cx="84" cy="43" r="3.2" fill="#3B82F6" stroke="#FFF" stroke-width="0.8"/>
          <circle cx="116" cy="43" r="3.2" fill="#22C55E" stroke="#FFF" stroke-width="0.8"/>
        `;
      }

      // 손 소품
      let propSvg = '';
      if (prop === 'prop_can') {
        propSvg = `
          <g transform="translate(0, 2)">
            <rect x="135" y="136" width="24" height="19" rx="5" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
            <path d="M135 144 L122 132" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="120" cy="130" r="3.5" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.2"/>
            <path d="M159 138 Q168 145 159 152" fill="none" stroke="#0284C7" stroke-width="3.2"/>
            <circle cx="115" cy="137" r="2" fill="#38BDF8"/>
            <circle cx="119" cy="142" r="1.8" fill="#38BDF8"/>
          </g>
        `;
      } else if (prop === 'prop_basket') {
        propSvg = `
          <path d="M130 140 L164 140 L157 165 L137 165 Z" fill="#D97706" stroke="#78350F" stroke-width="2"/>
          <line x1="133" y1="148" x2="161" y2="148" stroke="#92400E" stroke-width="1.5"/>
          <line x1="135" y1="156" x2="159" y2="156" stroke="#92400E" stroke-width="1.5"/>
          <path d="M134 140 Q147 120 160 140" fill="none" stroke="#78350F" stroke-width="3.2"/>
          <circle cx="141" cy="137" r="6" fill="#EF4444" stroke="#B91C1C" stroke-width="1"/>
          <circle cx="152" cy="137" r="6" fill="#F97316" stroke="#C2410C" stroke-width="1"/>
          <circle cx="147" cy="132" r="5" fill="#4ADE80" stroke="#15803D" stroke-width="1"/>
        `;
      } else if (prop === 'prop_wand') {
        propSvg = `
          <line x1="140" y1="166" x2="158" y2="120" stroke="#9333EA" stroke-width="4.5" stroke-linecap="round"/>
          <polygon points="159,107 163,116 173,116 165,122 168,131 159,125 150,131 153,122 145,116 155,116" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>
          <circle cx="146" cy="110" r="2.2" fill="#FEF08A"/>
          <circle cx="173" cy="130" r="2" fill="#FDE047"/>
        `;
      }

      // 일러스트 반려동물
      let petSvg = '';
      if (pet === 'pet_chick') {
        petSvg = `
          <g transform="translate(22, 136)">
            <ellipse cx="22" cy="28" rx="14" ry="13" fill="#FDE047" stroke="#EAB308" stroke-width="1.5"/>
            <circle cx="22" cy="15" r="10" fill="#FEF08A" stroke="#EAB308" stroke-width="1.5"/>
            <circle cx="18" cy="14" r="1.8" fill="#1F2937"/>
            <circle cx="26" cy="14" r="1.8" fill="#1F2937"/>
            <polygon points="20,17 24,17 22,20" fill="#F97316"/>
            <path d="M9 28 Q5 24 11 22" fill="#FACC15" stroke="#EAB308" stroke-width="1.2"/>
          </g>
        `;
      } else if (pet === 'pet_bunny') {
        petSvg = `
          <g transform="translate(20, 128)">
            <ellipse cx="16" cy="12" rx="4.5" ry="12" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.4"/>
            <ellipse cx="28" cy="12" rx="4.5" ry="12" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.4"/>
            <ellipse cx="16" cy="13" rx="2.2" ry="8" fill="#FDA4AF"/>
            <ellipse cx="28" cy="13" rx="2.2" ry="8" fill="#FDA4AF"/>
            <ellipse cx="22" cy="36" rx="13" ry="12" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.4"/>
            <circle cx="22" cy="24" r="11" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1.4"/>
            <circle cx="18" cy="23" r="1.8" fill="#1F2937"/>
            <circle cx="26" cy="23" r="1.8" fill="#1F2937"/>
            <ellipse cx="22" cy="26" rx="2" ry="1.3" fill="#FB7185"/>
          </g>
        `;
      } else if (pet === 'pet_dog') {
        petSvg = `
          <g transform="translate(18, 132)">
            <ellipse cx="11" cy="20" rx="5" ry="10" transform="rotate(15 11 20)" fill="#92400E"/>
            <ellipse cx="33" cy="20" rx="5" ry="10" transform="rotate(-15 33 20)" fill="#92400E"/>
            <ellipse cx="22" cy="34" rx="14" ry="12" fill="#D97706" stroke="#92400E" stroke-width="1.4"/>
            <circle cx="22" cy="20" r="12" fill="#F59E0B" stroke="#92400E" stroke-width="1.4"/>
            <circle cx="17.5" cy="18" r="2" fill="#1F2937"/>
            <circle cx="26.5" cy="18" r="2" fill="#1F2937"/>
            <ellipse cx="22" cy="22" rx="3" ry="2" fill="#1F2937"/>
            <path d="M19 25 Q22 28 25 25" fill="none" stroke="#78350F" stroke-width="1.5" stroke-linecap="round"/>
          </g>
        `;
      }

      return `
        <svg width="${size}" height="${size}" viewBox="0 0 200 200" shape-rendering="crispEdges" class="avatar-svg" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          ${bgSvg}
          ${capeBack}
          <!-- 목 & 팔 (픽셀 아웃라인) -->
          <rect x="92" y="112" width="16" height="14" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="52" y="136" width="18" height="18" rx="2" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="130" y="136" width="18" height="18" rx="2" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2.5"/>
          ${outfitSvg}
          <!-- 귀 -->
          <rect x="56" y="78" width="12" height="18" rx="2" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2.5"/>
          <rect x="132" y="78" width="12" height="18" rx="2" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="2.5"/>
          <!-- 머리 (16비트 픽셀 외곽선) -->
          <circle cx="100" cy="86" r="38" fill="url(#${uid}skin)" stroke="#2B1E1A" stroke-width="3.2"/>
          <!-- 자연스러운 앞머리 & 옆머리 -->
          <path d="M60 84 Q60 44 100 44 Q140 44 140 84 Q128 66 114 68 Q106 58 98 68 Q84 60 72 70 Q64 76 60 84 Z" fill="url(#${uid}hair)" stroke="#2B1E1A" stroke-width="2.5"/>
          <path d="M78 55 Q98 48 118 55" fill="none" stroke="#78492A" stroke-width="2.5" stroke-linecap="square" opacity="0.7"/>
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
