/* K-SAJU DESTINY — Compatibility, Reunion & 78-Card Tarot Engine v1.0.0
 * Zero external API calls. Powered by ManseryeokEngine v1.0.0.
 * Honest Boundary: Real payment checkout is deferred to Step 11.
 * Individual 78 illustrated card-face artworks are pending approval (SVG emblem faces active).
 */
(function (global) {
  'use strict';

  var PRODUCTS = [
    { id:'match_free',    title:'기본 궁합',         priceKrw:0,    charKo:'붉은 실의 신녀' },
    { id:'match_couple',  title:'프리미엄 커플 궁합', priceKrw:6900, charKo:'붉은 실의 신녀' },
    { id:'match_wedding', title:'프리미엄 결혼 궁합', priceKrw:9900, charKo:'붉은 실의 신녀' },
    { id:'reunion_prem',  title:'프리미엄 재회운',    priceKrw:6900, charKo:'천년 구미호' },
    { id:'tarot_1',       title:'오늘의 1장 타로',   priceKrw:0,    charKo:'흑월 점술사' },
    { id:'tarot_3',       title:'3장 상세 타로',      priceKrw:1900, charKo:'흑월 점술사' },
    { id:'tarot_5',       title:'5장 심층 타로',      priceKrw:2900, charKo:'흑월 점술사' },
    { id:'tarot_7',       title:'7장 종합 타로',      priceKrw:4900, charKo:'흑월 점술사' },
    { id:'tarot_10',      title:'10장 켈틱 크로스',   priceKrw:6900, charKo:'흑월 점술사' }
  ];

  var REL_TYPES = [
    { id:'couple',   label:'커플 궁합' },
    { id:'wedding',  label:'결혼 궁합' },
    { id:'crush',    label:'썸·새로운 인연' },
    { id:'friend',   label:'친구 궁합' },
    { id:'coworker', label:'직장 동료' },
    { id:'partner',  label:'사업 파트너' }
  ];

  var STEM_COMBINE = [[0,5],[1,6],[2,7],[3,8],[4,9]];
  var BRANCH_SIX = [[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]];
  var BRANCH_CLASH = [[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];

  function hasPair(list, a, b) {
    for (var i = 0; i < list.length; i++) {
      if ((list[i][0] === a && list[i][1] === b) || (list[i][0] === b && list[i][1] === a)) return true;
    }
    return false;
  }

  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function calculateMatch(sajuA, sajuB, relType) {
    if (!sajuA || !sajuA.ok || !sajuB || !sajuB.ok) return { ok:false, error:'두 사람의 유효한 생년월일을 모두 입력해 주세요.' };
    var dsa = sajuA.pillars.day.stemIdx, dsb = sajuB.pillars.day.stemIdx;
    var dba = sajuA.pillars.day.branchIdx, dbb = sajuB.pillars.day.branchIdx;
    var stemComb = hasPair(STEM_COMBINE, dsa, dsb);
    var brSix = hasPair(BRANCH_SIX, dba, dbb);
    var brClash = hasPair(BRANCH_CLASH, dba, dbb);

    // Deterministic Five Elements complementarity
    var compBonus = 0;
    for (var i = 0; i < 5; i++) {
      var a = sajuA.elements[i].count, b = sajuB.elements[i].count;
      if ((a === 0 && b >= 2) || (b === 0 && a >= 2)) compBonus += 6;
      else if (Math.abs(a - b) <= 1) compBonus += 2;
    }

    var base = 68 + (stemComb ? 12 : 0) + (brSix ? 9 : 0) - (brClash ? 6 : 0) + Math.min(12, compBonus);
    base = Math.max(52, Math.min(96, base));

    var seed = hashSeed(sajuA.pillars.day.text + '|' + sajuB.pillars.day.text + '|' + (relType || 'couple'));
    function sub(shift, delta) {
      return Math.max(50, Math.min(97, base + ((seed >> shift) % 13) - 6 + (delta || 0)));
    }

    var notes = [];
    if (stemComb) notes.push('일간 천간합(' + sajuA.pillars.day.stem + '·' + sajuB.pillars.day.stem + '): 서로 자연스럽게 끌리고 보완하는 기운');
    if (brSix) notes.push('일지 지지육합(' + sajuA.pillars.day.branch + '·' + sajuB.pillars.day.branch + '): 생활 리듬과 정서적 안정감이 맞기 쉬운 조합');
    if (brClash) notes.push('일지 지지충(' + sajuA.pillars.day.branch + '·' + sajuB.pillars.day.branch + '): 다른 시선이 강한 만큼 대화 속도와 경계를 존중하면 성장');
    if (!notes.length) notes.push('강한 합이나 충 없이 편안하고 담백하게 균형을 맞춰 가는 관계');

    return {
      ok: true,
      relType: relType || 'couple',
      disclaimer: '오락·자기성찰용 지표이며 실제 관계 성공 확률이나 이별을 단정하지 않습니다.',
      total: base,
      metrics: [
        { k:'성격', v: sub(1, 0) },
        { k:'감정 표현', v: sub(3, stemComb ? 3 : 0) },
        { k:'대화', v: sub(5, brSix ? 3 : 0) },
        { k:'연애 성향', v: sub(7, 0) },
        { k:'결혼 생활', v: sub(9, brSix ? 4 : -1) },
        { k:'경제 생활', v: sub(11, 0) },
        { k:'생활 방식', v: sub(13, 0) },
        { k:'갈등 해결', v: sub(15, brClash ? -4 : 2) },
        { k:'장기 흐름', v: sub(17, 0) }
      ],
      notes: notes,
      summary: sajuA.pillars.day.hanja + '(' + sajuA.pillars.day.text + ') × ' + sajuB.pillars.day.hanja + '(' + sajuB.pillars.day.text + ') — ' + notes[0]
    };
  }

  function analyzeReunion(sajuA, topic, memo) {
    var topicMap = {
      breakup:  '관계가 끝난 뒤 가장 먼저 필요한 것은 상대의 마음 추측보다 내 감정의 속도를 지키는 일입니다.',
      contact:  '다시 연락을 고민하신다면 답장을 기대하기보다 내 마음이 정리됐는지를 먼저 점검해 보세요.',
      lingering:'미련은 사랑의 크기뿐 아니라 익숙함이 남긴 잔향일 수 있습니다.',
      heal:     '이별 직후에는 수면·식사·하루 산책처럼 작은 생활 리듬을 되찾는 것이 가장 빠른 회복입니다.',
      newlove:  '새 인연을 억지로 찾기보다 지난 관계에서 내가 바랐던 존중의 기준을 적어 보세요.',
      reflect:  '반복되는 갈등 패턴을 글로 정리하면 다음 선택이 훨씬 선명해집니다.'
    };
    var baseLine = topicMap[topic] || topicMap.reflect;
    var dayTxt = sajuA && sajuA.ok ? (sajuA.pillars.day.hanja + '(' + sajuA.pillars.day.text + ') 일간 기준: ') : '';
    return {
      title: '천년 구미호의 재회·마음 정리 안내',
      disclaimer: '상대방의 실제 생각·재회 확률·연락 날짜는 단정하지 않으며, 상대가 원치 않는 반복 연락은 권유하지 않습니다.',
      body: dayTxt + baseLine + (memo ? ('\n\n남겨 주신 고민("' + memo.slice(0, 80) + '")을 바탕으로 서두르지 말고 상대의 경계와 본인의 편안함을 함께 살펴보세요.') : '')
    };
  }

  // ===== ORIGINAL 78-CARD KOREAN FANTASY TAROT DATABASE =====
  var MAJOR = [
    ['The Fool','바보','새로운 출발과 순수한 호기심','막연한 조급함, 준비 부족 점검'],
    ['The Magician','마법사','자원과 의지를 모으는 실행력','에너지 분산, 계획 재정비'],
    ['The High Priestess','여사제','직관과 내면의 고요한 지혜','감정 억압, 솔직한 내면 확인'],
    ['The Empress','여황제','풍요로움, 돌봄과 창조성','지나친 과잉 보호, 자기 돌봄 필요'],
    ['The Emperor','황제','질서, 책임감과 단단한 기반','고집과 경직성, 유연한 소통 필요'],
    ['The Hierophant','교황','전통, 멘토와 신뢰의 규범','관성에 갇힘, 새로운 시각 탐색'],
    ['The Lovers','연인','진심 어린 선택과 깊은 조화','가치관 충돌, 우선순위 정리'],
    ['The Chariot','전차','집중력과 목표를 향한 추진','방향성 혼란, 속도 조절 필요'],
    ['Strength','힘','부드러운 인내와 내면의 용기','자신감 저하, 휴식과 회복 우선'],
    ['The Hermit','은둔자','성찰과 깊은 내면의 등불','지나친 고립, 작은 연결 열기'],
    ['Wheel of Fortune','운명의 수레바퀴','변화의 흐름과 전환의 시기','일시적 정체, 흐름에 맞춘 적응'],
    ['Justice','정의','공정함과 균형 잡힌 판단','편향 점검, 사실 기반 재확인'],
    ['The Hanged Man','매달린 사람','관점 전환과 기다림의 지혜','답답한 정체, 놓아 줄 부분 구분'],
    ['Death','죽음(전환)','낡은 장의 마감과 새로운 변화','변화에 대한 망설임, 천천히 정리'],
    ['Temperance','절제','조화와 절묘한 균형 감각','리듬 불균형, 극단 줄이기'],
    ['The Devil','악마','집착과 유혹에 대한 자각','묵은 습관에서 벗어나기 시작함'],
    ['The Tower','탑','갑작스러운 전환과 재정비','작은 균열을 미리 살피는 지혜'],
    ['The Star','별','희망, 치유와 맑은 영감','지친 마음, 작은 기대 회복'],
    ['The Moon','달','불확실성과 직관의 민감함','안개가 걷히며 진실이 또렷해짐'],
    ['The Sun','태양','명쾌함, 활력과 밝은 에너지','속도만 조절하면 충분히 빛남'],
    ['Judgement','심판','깨달음, 화해와 새로운 부름','자기 비판을 줄이고 다음 단계 준비'],
    ['The World','세계','완성, 성취와 조화로운 순환','마지막 매듭을 다듬는 마무리 단계']
  ];

  var SUITS = [
    { key:'wands',     ko:'완드',     en:'Wands',     theme:'열정·행동·창의' },
    { key:'cups',      ko:'컵',       en:'Cups',      theme:'감정·사랑·관계' },
    { key:'swords',    ko:'소드',     en:'Swords',    theme:'사고·판단·결정' },
    { key:'pentacles', ko:'펜타클',   en:'Pentacles', theme:'현실·재물·안정' }
  ];
  var RANKS = ['Ace','2','3','4','5','6','7','8','9','10','Page','Knight','Queen','King'];
  var RANKS_KO = ['에이스','2','3','4','5','6','7','8','9','10','페이지','나이트','퀸','킹'];

  var TAROT_78 = [];
  MAJOR.forEach(function (m, i) {
    TAROT_78.push({
      id: 'major-' + i, num: i, suit: 'major', suitKo: '메이저',
      en: m[0], ko: m[1], upright: m[2], reversed: m[3]
    });
  });
  SUITS.forEach(function (s) {
    RANKS.forEach(function (r, idx) {
      TAROT_78.push({
        id: s.key + '-' + (idx + 1), num: idx + 1, suit: s.key, suitKo: s.ko,
        en: r + ' of ' + s.en, ko: s.ko + ' ' + RANKS_KO[idx],
        upright: s.theme + '의 흐름이 또렷하게 드러나는 카드 (' + RANKS_KO[idx] + ')',
        reversed: s.theme + '의 속도를 늦추고 균형을 점검하는 신호 (' + RANKS_KO[idx] + ')'
      });
    });
  });

  var SPREADS = {
    1:  ['오늘의 메시지'],
    3:  ['과거','현재','앞으로 고려할 방향'],
    5:  ['현재 상황','고민의 원인','장애 요소','가능한 선택','종합 조언'],
    7:  ['현재 상황','내면의 감정','외부 환경','관계의 특징','고려할 문제','가능한 변화','종합 조언'],
    10: ['현재 상황','장애 요소','내면의 기반','과거의 영향','의식적 목표','가까운 흐름','자신의 태도','주변 환경','기대와 두려움','종합 방향']
  };

  function drawTarot(count, allowReversed) {
    var n = SPREADS[count] ? count : 1;
    var pool = TAROT_78.slice();
    // Fisher-Yates shuffle (zero duplicates guaranteed!)
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    var labels = SPREADS[n];
    return pool.slice(0, n).map(function (card, idx) {
      var rev = allowReversed ? (Math.random() < 0.35) : false;
      return {
        position: labels[idx],
        card: card,
        reversed: rev,
        meaning: rev ? card.reversed : card.upright
      };
    });
  }

  global.MatchTarotEngine = {
    VERSION: '1.0.0',
    PRODUCTS: PRODUCTS,
    REL_TYPES: REL_TYPES,
    TAROT_78: TAROT_78,
    SPREADS: SPREADS,
    calculateMatch: calculateMatch,
    analyzeReunion: analyzeReunion,
    drawTarot: drawTarot
  };
})(window);
