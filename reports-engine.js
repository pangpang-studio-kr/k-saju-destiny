/* K-SAJU DESTINY — Free & Premium Saju Reports Engine v1.0.0
 * Zero external API calls. 100% driven by ManseryeokEngine v1.0.0 output.
 * Honest Boundary: Real payment checkout is intentionally deferred to Checkout.
 * No fake checkout confirmation, no death/disease/lottery/investment guarantees.
 */
(function (global) {
  'use strict';

  var PRODUCTS = [
    { id:'lifetime', charId:'oracle',    charKo:'운명의 도령', title:'평생 종합사주 리포트', subtitle:'15개 챕터 · 종합 분석 전자책', priceKrw:19900, priceUsd:14.99, badge:'대표 상품', chapters:15 },
    { id:'wealth',   charId:'dragon',    charKo:'황금 용왕',   title:'재물운 프리미엄 리포트', subtitle:'정재·편재·소비·저축·10년 흐름', priceKrw:4900, priceUsd:3.99, badge:'인기', chapters:8 },
    { id:'love',     charId:'moonlight', charKo:'달빛 선녀',   title:'연애·결혼운 리포트', subtitle:'사랑 표현·인연·관계 균형 조언', priceKrw:4900, priceUsd:3.99, badge:'인기', chapters:8 },
    { id:'career',   charId:'tiger',     charKo:'백호 산신령', title:'직업·진로운 리포트', subtitle:'조직·리더십·창의·기술·영업 적성', priceKrw:6900, priceUsd:4.99, badge:'추천', chapters:8 },
    { id:'business', charId:'dragon',    charKo:'황금 용왕',   title:'사업운 프리미엄 리포트', subtitle:'독립·협상·자금관리·동업 주의점', priceKrw:6900, priceUsd:4.99, badge:'비즈니스', chapters:8 },
    { id:'daeun',    charId:'azure',     charKo:'청룡 도사',   title:'10년 대운 리포트', subtitle:'현재·이전·다음 대운 & 향후 세운', priceKrw:12900, priceUsd:9.99, badge:'심화', chapters:9 },
    { id:'newyear',  charId:'phoenix',   charKo:'봉황 여왕',   title:'신년운세 리포트', subtitle:'연간 총운 + 12개월 절기별 흐름', priceKrw:9900, priceUsd:6.99, badge:'시즌', chapters:13 }
  ];

  var EL_ADVICE = {
    wood:  { trait:'성장과 추진력', strength:'새로운 일을 벌이고 배우는 힘', caution:'조급함으로 마무리가 흐트러질 수 있음', color:'에메랄드 그린', num:'3, 8', act:'산책하며 아이디어를 메모하기' },
    fire:  { trait:'열정과 표현력', strength:'사람의 시선을 끄는 밝은 전달력', caution:'감정 기복과 충동적 소비를 조절하기', color:'버건디 골드', num:'2, 7', act:'감사 인사나 짧은 안부 메시지 보내기' },
    earth: { trait:'안정과 포용력', strength:'주변을 조율하고 끝까지 버티는 힘', caution:'변화를 미루거나 고집이 세질 수 있음', color:'샴페인 골드', num:'5, 0', act:'책상·지갑 정리로 흐름 정돈하기' },
    metal: { trait:'질서와 결단력', strength:'기준이 분명하고 우선순위가 빠름', caution:'지나친 완벽주의로 피로가 쌓일 수 있음', color:'실버 화이트', num:'4, 9', act:'오늘 할 일 3가지만 남기고 과감히 덜기' },
    water: { trait:'지혜와 유연성', strength:'상황을 읽고 흐름에 맞춰 적응하는 힘', caution:'생각이 많아 실행 타이밍을 놓치기 쉬움', color:'딥 네이비', num:'1, 6', act:'따뜻한 물 한 잔과 10분 조용한 정리' }
  };

  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function dominantAndWeakEl(saju) {
    var sorted = saju.elements.slice().sort(function (a, b) { return b.count - a.count; });
    return { strong: sorted[0], weak: sorted[sorted.length - 1] };
  }

  function generateDailyFortune(saju, dateStr) {
    if (!saju || !saju.ok) return null;
    var dStr = dateStr || new Date().toISOString().slice(0, 10);
    var seedStr = saju.pillars.day.text + '|' + saju.luckNow.ilun.text + '|' + dStr;
    var h = hashSeed(seedStr);
    var dw = dominantAndWeakEl(saju);
    var adv = EL_ADVICE[dw.weak.key] || EL_ADVICE.earth;
    var sAdv = EL_ADVICE[dw.strong.key] || EL_ADVICE.wood;

    var baseScore = 62 + (h % 33); // 62..94 entertainment score
    var loveScore = 58 + ((h >> 3) % 37);
    var wealthScore = 55 + ((h >> 5) % 40);
    var careerScore = 60 + ((h >> 7) % 36);
    var socialScore = 59 + ((h >> 9) % 36);

    return {
      date: dStr,
      character: '별빛 무녀',
      scoreDisclaimer: '오락·자기성찰용 지표 (과학적 예측 아님)',
      totalScore: baseScore,
      subScores: { love: loveScore, wealth: wealthScore, career: careerScore, social: socialScore },
      summary: saju.pillars.day.stem + '(' + saju.pillars.day.stemEl.ko + ') 일간이 오늘 ' + saju.luckNow.ilun.hanja + '(' + saju.luckNow.ilun.text + ') 일진을 만났습니다. 평소 강한 ' + sAdv.trait + '을 앞세우기보다 부족한 ' + dw.weak.ko + '(' + dw.weak.han + ') 기운인 ' + adv.trait + '을 보태는 하루로 삼아 보세요.',
      loveText: '말의 속도보다 상대의 이야기를 끝까지 듣는 태도가 좋은 분위기를 만듭니다.',
      wealthText: '계획에 없던 소액 지출을 한 번 더 멈춰 보면 만족도가 커지는 흐름입니다.',
      careerText: '핵심 일정 1~2가지를 오전에 매듭지으면 오후 여유가 생깁니다.',
      socialText: '오랜만에 생각난 지인에게 가볍게 안부를 건네기 무난한 날입니다.',
      luckyColor: adv.color,
      luckyNumber: adv.num,
      recommend: adv.act,
      caution: sAdv.caution,
      oneLine: '오늘은 "' + dw.weak.ko + '(' + dw.weak.han + ')"의 균형을 챙기는 날 — 작은 정돈이 큰 편안함을 부릅니다.',
      voiceScript: '오늘의 별빛 운세를 전해 드립니다. ' + saju.pillars.day.text + ' 일간인 당신의 오늘 종합 지수는 ' + baseScore + '점입니다. 행운의 색은 ' + adv.color + ', 추천 행동은 ' + adv.act + '입니다.'
    };
  }

  function buildLifetimeChapters(saju) {
    var dw = dominantAndWeakEl(saju);
    var sAdv = EL_ADVICE[dw.strong.key];
    var wAdv = EL_ADVICE[dw.weak.key];
    var curDu = saju.daeun.filter(function(d){ return d.isCurrent; })[0] || saju.daeun[0];
    var timeNote = saju.input.unknownTime ? ' (출생 시간 미확인으로 시주 제외·3주 기준 제한 해석)' : '';
    var titles = [
      ['1. 타고난 사주팔자와 인생의 기본 구조', saju.pillars.year.hanja + ' · ' + saju.pillars.month.hanja + ' · ' + saju.pillars.day.hanja + ' · ' + (saju.pillars.hour ? saju.pillars.hour.hanja : '미확인') + timeNote + ' 구조로, 일간 ' + saju.pillars.day.stem + '(' + saju.pillars.day.stemEl.han + ')이 중심축을 이룹니다.'],
      ['2. 오행과 음양의 균형', '원국 오행 중 ' + dw.strong.ko + '(' + dw.strong.han + ') ' + dw.strong.count + '개로 가장 두드러지고, ' + dw.weak.ko + '(' + dw.weak.han + ') ' + dw.weak.count + '개로 보완이 필요합니다. 음양은 ' + saju.yinYang.yang + '양 / ' + saju.yinYang.yin + '음입니다.'],
      ['3. 타고난 성격과 기질', sAdv.strength + '이 자연스러운 장점입니다. 반면 ' + sAdv.caution + ' 점은 꾸준히 의식하면 좋습니다.'],
      ['4. 장점과 잠재력', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['5. 약점과 개선 방향', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['6. 재물운과 경제적 성향', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['7. 직업운과 적성', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['8. 사업운과 창업 성향', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['9. 연애운과 사랑의 성향', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['10. 결혼운과 배우자 관계', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['11. 가족운과 인간관계', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['12. 생활 균형과 자기관리', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['13. 10년 단위 대운 분석', '현재 구간: ' + curDu.ageFrom + '~' + curDu.ageTo + '세 ' + curDu.pillar.hanja + '(' + curDu.pillar.text + ') · ' + curDu.pillar.stemGod + ' — 상세 챕터는 프리미엄'],
      ['14. 향후 10년의 세운 해석', '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.'],
      ['15. 종합적인 인생 방향과 조언', '보완 키워드: ' + wAdv.trait + ' (' + wAdv.color + ') — 상세 조언은 프리미엄']
    ];
    return titles.map(function (pair, i) {
      return { num: i + 1, title: pair[0], preview: i < 3, body: pair[1] };
    });
  }

  function buildReportPreview(productId, saju) {
    var prod = PRODUCTS.filter(function(p){ return p.id === productId; })[0] || PRODUCTS[0];
    var dw = dominantAndWeakEl(saju);
    var curDu = saju.daeun.filter(function(d){ return d.isCurrent; })[0] || saju.daeun[0];
    if (productId === 'lifetime') {
      return { product: prod, chapters: buildLifetimeChapters(saju) };
    }
    var chapters = [
      { num:1, preview:true, title:'1. 핵심 사주 요약', body: saju.pillars.day.text + ' 일간 기준 · 우세 오행 ' + dw.strong.ko + '(' + dw.strong.count + ') / 보완 오행 ' + dw.weak.ko + '(' + dw.weak.count + ') · 현재 대운 ' + curDu.pillar.hanja + '(' + curDu.pillar.stemGod + ')' },
      { num:2, preview:true, title:'2. ' + prod.charKo + '의 한마디', body: '실제 출생 계산값(' + saju.pillars.year.hanja + ' ' + saju.pillars.month.hanja + ' ' + saju.pillars.day.hanja + ')을 바탕으로 ' + prod.title + '의 개인별 방향을 짚어 드립니다. 단정적 예측이 아닌 자기성찰 참고 자료입니다.' }
    ];
    for (var i = 3; i <= prod.chapters; i++) {
      chapters.push({ num:i, preview:false, title: i + '. 상세 분석 섹션', body: '광고 1회 시청 후 상세 분석 전체를 무료로 확인하세요.' });
    }
    return { product: prod, chapters: chapters };
  }

  global.ReportsEngine = {
    VERSION: '1.0.0',
    PRODUCTS: PRODUCTS,
    generateDailyFortune: generateDailyFortune,
    buildReportPreview: buildReportPreview
  };
})(window);
