/* K-SAJU DESTINY — 운명의 도령 평생사주 전용 엔진 (ksd-lifetime-engine.js)
 * External AI / Paid API: ZERO (0원).
 * Runs 100% on actual ManseryeokEngine v2.0.0 + MYEONGRI_DB outputs.
 * Supports 12-language question intent detection + 16-chapter Lifetime Saju.
 */
(function () {
  'use strict';

  var INTENTS = [
    { id: 'job',      re: /취업|채용|면접|자소서|공채|입사|job[\s-]?hunt|hire|resume|interview|就職|採用|面接|求职|面试|求職|面試|empleo|entrevista|emploi|entretien|bewerb|vorstell|หางาน|สัมภาษณ์|xin việc|phỏng vấn|lamar|wawancara/i },
    { id: 'move',     re: /이직|퇴사|옮기|계속 다|switch|leave job|resign|quit|転職|退職|跳槽|离职|轉職|離職|cambiar de trabajo|renunciar|mudar de emprego|changer d.emploi|wechseln|kündig|ย้ายงาน|ลาออก|chuyển việc|nghỉ việc|pindah kerja|resign/i },
    { id: 'business', re: /사업|창업|동업|자영업|가게|장사|business|startup|founder|entrepreneur|起業|事業|创业|創業|合伙|negocio|emprend|empresa|entreprise|geschäft|gründ|ธุรกิจ|เปิดร้าน|kinh doanh|khởi nghiệp|bisnis|usaha/i },
    { id: 'wealth',   re: /재물|돈|투자|재테크|주식|코인|부동산|빚|저축|월급|수입|money|wealth|invest|debt|save|finance|金運|お金|投資|财运|財運|投资|赚钱|dinero|dinheiro|argent|geld|การเงิน|ลงทุน|tài lộc|tiền|đầu tư|rezeki|uang|investasi/i },
    { id: 'reunion',  re: /재회|헤어진|전남친|전여친|연락|돌아올|ex\b|reunion|get back together|breakup|復縁|元彼|元カノ|复合|復合|前任|reencuentro|reconcilia|retrouvaille|wiedersehen|แฟนเก่า|คืนดี|người cũ|quay lại|mantan|balikan/i },
    { id: 'marriage', re: /결혼|배우자|혼인|신혼|wedding|marriage|marry|spouse|結婚|婚姻|配偶者|结婚|婚姻|配偶|matrimonio|casamento|mariage|heirat|แต่งงาน|hôn nhân|kết hôn|nikah|pernikahan/i },
    { id: 'love',     re: /연애|사랑|이상형|인연|짝사랑|썸|남친|여친|애인|love|romance|crush|date|partner|single|恋愛|恋人|好き|恋爱|戀愛|感情|对象|amor|amour|liebe|ความรัก|แฟน|tình yêu|tình duyên|cinta|pacar/i },
    { id: 'relation', re: /인간관계|가족|친구|부모|형제|갈등|직장 동료|상사|relationship|family|parent|friend|conflict|boss|colleague|人間関係|家族|友人|关系|家人|朋友|familia|famille|familie|ครอบครัว|gia đình|keluarga/i },
    { id: 'health',   re: /건강|체력|피로|수면|불면|스트레스|아프|health|sleep|stress|tired|fatigue|健康|体調|ストレス|睡眠|健康|体力|压力|salud|saúde|santé|gesundheit|สุขภาพ|sức khỏe|kesehatan/i },
    { id: 'career',   re: /직업|직장|진로|적성|승진|커리어|career|promotion|aptitude|profession|仕事|職業|昇進|职业|職業|晋升|carrera|carreira|carrière|karriere|การงาน|อาชีพ|sự nghiệp|nghề|karier|profesi/i }
  ];

  var EL_STYLE = {
    wood:  { trait: '성장과 배움의 에너지가 강하고 새로운 가능성을 빠르게 발견하는 추진형', weak: '방향을 한 번에 너무 넓게 잡지 않도록 우선순위를 좁히는 훈련', money: '장기 성장성·네트워크·교육/콘텐츠형 수익과 궁합이 좋습니다.', love: '함께 성장하고 대화로 비전을 나눌 수 있는 상대에게 깊이 끌립니다.', work: '기획·교육·영업·브랜드·마케팅처럼 키우고 확장하는 직무' },
    fire:  { trait: '열정과 표현력이 뚜렷하고 주변 분위기를 단번에 밝히는 활력형', weak: '감정과 속도가 과열될 때 한 박자 쉬고 숫자로 확인하는 습관', money: '홍보·영업·콘텐츠·브랜드 노출처럼 사람과 관심이 모이는 곳에서 힘이 납니다.', love: '솔직하고 따뜻한 표현이 매력이며, 서운함도 부드럽게 식히며 풀어야 오래갑니다.', work: '영업·홍보·콘텐츠·미디어·서비스·강의처럼 에너지가 드러나는 직무' },
    earth: { trait: '책임감과 안정감이 탄탄하고 한 번 맡은 일을 끝까지 지켜내는 중심형', weak: '변화가 필요한 시점에 너무 오래 버티거나 혼자 책임지려 하는 경향', money: '꾸준한 반복 수입·부동산/장기 저축·신뢰 기반 중개와 잘 맞습니다.', love: '말보다 꾸준한 행동과 신뢰로 사랑을 지키며 현실적인 안정감을 중시합니다.', work: '관리·운영·중개·재무·행정·고객관리처럼 신뢰가 축적되는 직무' },
    metal: { trait: '기준과 분별력이 명확하고 핵심을 빠르게 정리하는 원칙형', weak: '스스로와 타인에게 기준이 지나치게 엄격해질 수 있는 점', money: '계약·수수료·전문 기술·정밀 관리처럼 원칙과 정확성이 돈이 되는 구조가 유리합니다.', love: '겉치레보다 존중과 일관성을 보며, 속마음을 부드럽게 표현할수록 관계가 깊어집니다.', work: '금융·법무/계약·품질·IT·엔지니어링·전략기획·전문직' },
    water: { trait: '통찰력과 유연함이 뛰어나 상황에 맞춰 길을 찾는 지혜형', weak: '생각이 많아져 결정을 미루거나 밤에 걱정이 커지는 패턴', money: '정보·유통·데이터·온라인 플랫폼·상담처럼 흐름을 읽는 수익 모델에 강합니다.', love: '상대 감정을 섬세하게 읽는 능력이 뛰어나며, 명확한 경계와 신뢰가 중요합니다.', work: '연구·분석·컨설팅·IT·유통·무역·글로벌·콘텐츠 기획' }
  };

  var INTENT_META = {
    job:      { label: '취업운 집중 상담', guide: '지원 직무 선택, 서류·포트폴리오, 면접 태도, 준비 타이밍' },
    move:     { label: '이직 vs 잔류 집중 상담', guide: '현재 직장 점검, 안전 이직 체크리스트, 이동 타이밍' },
    business: { label: '사업·창업 집중 상담', guide: '추천 업종, 초기 고정비 통제, 단독 vs 동업 기준, 현금흐름' },
    wealth:   { label: '재물·금전 집중 상담', guide: '수입 구조, 소비 통제, 저축·분산 원칙, 투자 리스크 관리' },
    reunion:  { label: '재회·관계 회복 집중 상담', guide: '연락 온도, 거리 조절, 반복 갈등 점검, 회복 vs 새 출발 기준' },
    marriage: { label: '결혼·배우자 집중 상담', guide: '결혼 기준 3가지, 생활·재정 조율, 장기 안정 조건' },
    love:     { label: '연애·인연 집중 상담', guide: '인연 통로, 호감 표현 속도, 이상형 기준, 오래 가는 대화법' },
    relation: { label: '인간관계·가족 집중 상담', guide: '거리 두기, 감정 절제, 말투 조정, 경계선 설정' },
    health:   { label: '생활·건강관리 집중 상담', guide: '수면·수분·스트레스 루틴, 피로 누적 신호, 회복 습관' },
    career:   { label: '직업·적성·승진 집중 상담', guide: '타고난 강점, 직무 포지셔닝, 성과 가시화, 장기 커리어' },
    general:  { label: '평생 종합 고민 집중 상담', guide: '현재 삶의 균형, 핵심 우선순위, 가까운 3~6개월 전략' }
  };

  var DISCLAIMER_12 = {
    ko: '※ 본 풀이는 자체 만세력 엔진(v2.0.0) 계산 결과에 기반한 전통 명리 해석으로, 미래의 성공·질병·사고·상대 속마음 등을 확정적으로 단정하지 않습니다.',
    en: '※ Based on our internal Manseryeok engine (v2.0.0), this traditional reading does not guarantee future success, illness, accidents, or another person’s thoughts.',
    ja: '※ 本鑑定は内蔵の万年暦エンジン(v2.0.0)に基づく伝統解釈であり、未来の成功・病気・事故・相手の本心を断定するものではありません。',
    'zh-CN': '※ 本解读基于内置万年历引擎(v2.0.0)，不武断保证未来成功、疾病、意外或他人内心。',
    'zh-TW': '※ 本解讀基於內置萬年曆引擎(v2.0.0)，不武斷保證未來成功、疾病、意外或他人內心。',
    es: '※ Basado en nuestro motor Manseryeok (v2.0.0), no garantiza éxito futuro, enfermedades, accidentes ni pensamientos ajenos.',
    pt: '※ Baseado no motor Manseryeok interno (v2.0.0), não garante sucesso futuro, doenças, acidentes ou pensamentos alheios.',
    fr: '※ Basé sur notre moteur Manseryeok (v2.0.0), ne garantit ni réussite, ni maladie, ni accident, ni pensées d’autrui.',
    de: '※ Basiert auf unserer Manseryeok-Engine (v2.0.0) und garantiert weder Erfolg noch Krankheit, Unfälle oder fremde Gedanken.',
    th: '※ อ้างอิงจากเอนจินปฏิทินจีนภายใน (v2.0.0) ไม่ฟันธงความสำเร็จ อาการป่วย อุบัติเหตุ หรือใจอีกฝ่าย',
    vi: '※ Dựa trên công cụ Tứ Trụ nội bộ (v2.0.0), không khẳng định chắc chắn thành công, bệnh tật, tai nạn hay suy nghĩ người khác.',
    id: '※ Berdasarkan mesin Manseryeok internal (v2.0.0), tidak memastikan kesuksesan, penyakit, kecelakaan, atau isi hati orang lain.'
  };

  function detectIntent(q) {
    var txt = (q || '').trim();
    if (!txt) return 'general';
    for (var i = 0; i < INTENTS.length; i++) {
      if (INTENTS[i].re.test(txt)) return INTENTS[i].id;
    }
    return 'general';
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildFocusedSection(intent, concern, ctx) {
    var m = INTENT_META[intent] || INTENT_META.general;
    var p = ctx.dayLabel, d = ctx.domKo, w = ctx.weakKo, ds = ctx.ds, ws = ctx.ws;
    var qLine = concern && concern.trim() ? ('“' + esc(concern.trim()) + '”\n\n') : '';
    var body = '';

    if (intent === 'job') {
      body = '취업 고민은 일주 ' + p + '와 ' + ctx.seunTxt + ' 흐름을 함께 보면, 무작정 지원 개수를 늘리는 것보다 내 강점(' + d + ')이 가장 잘 드러나는 직무로 좁혀 지원하는 전략이 훨씬 효과적입니다.\n\n' +
        '• 적합한 직종 방향: ' + ds.work + '\n' +
        '• 보완 포인트: ' + ds.weak + '\n' +
        '• 이력서·포트폴리오 전략: ‘열심히 했다’ 대신 실제 수치(기간·매출·개선율·처리량)로 증명되는 성과 3~5개를 맨 위에 배치하세요.\n' +
        '• 면접 태도 조언: 모르는 질문을 길게 둘러대기보다, 알고 있는 핵심 원리와 해결 과정을 담백하게 말하는 편이 신뢰를 크게 높입니다.\n' +
        '• 가까운 4주 실천: ① 목표 직무 2~3개 확정 ② 맞춤 이력서 2버전 완성 ③ 모의 질문 10개 소리 내어 연습 ④ 상·하반기 채용 일정 캘린더 고정.';
    } else if (intent === 'move') {
      body = '이직할지 남을지 고민할 때는 피곤한 하루의 감정만으로 결정하지 않는 것이 핵심입니다. 일주 ' + p + '의 구조는 ‘다음 선택지(오퍼)를 먼저 확보한 뒤 움직이는 안전 이직’에서 가장 힘을 발휘합니다.\n\n' +
        '• 현재 직장 점검 기준: ① 보상·연봉 ② 2년 뒤 남는 직무 자산 ③ 팀 문화·체력. 세 가지 중 두 가지 이상이 뚜렷하게 나아지는 곳으로 이동하세요.\n' +
        '• 주의할 점: ' + ds.weak + '\n' +
        '• 실천 전략: 퇴사를 먼저 선언하기보다 3~6개월 동안 이력서 최신화·외부 면접·시장 연봉 조사를 조용히 병행하세요.';
    } else if (intent === 'business') {
      body = '사업 고민은 일주 ' + p + '의 ' + d + ' 에너지를 어떻게 ‘현금흐름’으로 바꾸느냐가 핵심입니다. 처음부터 큰 고정비를 걸기보다 소규모 파일럿으로 실제 고객 반응을 검증하는 순서가 안전합니다.\n\n' +
        '• 잘 맞는 업종: ' + ds.work + '\n' +
        '• 자금 원칙: 매출과 개인 돈을 철저히 분리하고, 세금·예비비를 따로 묶어 최소 6개월 버퍼를 확보하세요.\n' +
        '• 동업 기준: 친분보다 지분·역할·정산·철수 조건을 서면으로 먼저 정리하는 것이 갈등을 막습니다.';
    } else if (intent === 'wealth') {
      body = '재물 고민은 ‘한 번의 대박’이 아니라 일주 ' + p + '와 ' + d + ' 기운을 살린 지속 가능한 수입 구조에서 풀립니다.\n\n' +
        '• 잘 맞는 수익 방식: ' + ds.money + '\n' +
        '• 소비·저축 원칙: 고정비를 분기마다 점검하고, 10만 원 이상 비정기 지출은 24시간 보류 규칙을 적용하세요.\n' +
        '• 투자 유의: 이해하지 못한 자산에 생활비나 빚을 넣지 말고, 비상금(3~6개월 생활비)을 분리한 뒤 분산 원칙을 지키세요.';
    } else if (intent === 'reunion') {
      body = '재회 고민에서 상대의 속마음이나 연락 시점을 단정할 수는 없습니다. 일주 ' + p + '의 관점에서는 서두른 설득보다 감정이 가라앉은 간격과 건강한 변화가 관계 회복의 열쇠입니다.\n\n' +
        '• 연락 원칙: 긴 해명 대신 낮 시간대의 짧고 부담 없는 안부 1~2문장이 상대의 경계심을 낮춥니다.\n' +
        '• 반복 갈등 점검: 다시 만나도 같은 이유로 지치지 않으려면, 이전 관계에서 반복된 대화 패턴 1~2가지를 먼저 정리하세요.\n' +
        '• 균형 기준: 연락 여부에 삶을 묶어 두지 말고, 먼저 4주 동안 수면·운동·일상을 회복해 안정된 중심으로 판단하세요.';
    } else if (intent === 'marriage') {
      body = '결혼 고민은 날짜를 단정하기보다 일주 ' + p + '의 현실적 안정 조건이 맞는 상대를 가려내는 데 초점을 맞추세요.\n\n' +
        '• 배우자 궁합 포인트: ' + ds.love + '\n' +
        '• 보완 기운(' + w + '): 나와 다른 성향 중에서도 생활 습관·돈 관리·갈등 대화 방식이 안정적인 사람과 오래 편안합니다.\n' +
        '• 실천 조언: 결혼 전 가장 중요한 현실 기준 3가지를 미리 정리하고, 최소 사계절을 함께 보내며 일상의 합을 살펴보세요.';
    } else if (intent === 'love') {
      body = '연애 고민은 일주 ' + p + '의 매력이 자연스럽게 드러나는 대화 속도와 편안한 인연 통로에서 답이 열립니다.\n\n' +
        '• 연애 성향: ' + ds.love + '\n' +
        '• 인연 통로: 지인 소개·취미/배움 모임·일상 동선에서 두세 번 자연스럽게 마주치며 상대의 배려심과 일관성을 보세요.\n' +
        '• 주의할 점: 초반의 강한 긴장감을 인연의 증거로 착각하지 말고, 만남 후 마음이 편안한지를 기준으로 삼으세요.';
    } else if (intent === 'relation') {
      body = '인간관계·가족 고민은 일주 ' + p + '의 기준과 상대의 기대 사이에서 ‘건강한 거리’를 잡는 것이 핵심입니다.\n\n' +
        '• 대화 원칙: 감정이 올라온 밤에 결론 내지 말고, ‘사실·내 감정·부탁 한 가지’ 세 문장으로 차분히 전달하세요.\n' +
        '• 경계선: 가까운 사이일수록 금전 거래·보증·무리한 희생에는 부드럽지만 분명한 선을 두세요.';
    } else if (intent === 'health') {
      body = '건강·컨디션 고민에서 질병을 단정할 수는 없지만, 강한 ' + d + ' 기운과 보완할 ' + w + ' 기운의 균형을 생활 습관으로 맞추는 것이 큰 도움이 됩니다.\n\n' +
        '• 일상 루틴: 하루 7시간 안팎의 규칙적 수면, 충분한 수분 섭취, 주 3회 가벼운 유산소·스트레칭을 우선 고정하세요.\n' +
        '• 회복 기준: 불편이 반복된다면 혼자 버티기보다 전문가 진료와 정기 검진으로 객관적으로 확인하세요.';
    } else if (intent === 'career') {
      body = '직업·적성·승진 고민은 일주 ' + p + '의 강점이 가장 높은 평가를 받는 자리를 고르는 문제입니다.\n\n' +
        '• 추천 분야: ' + ds.work + '\n' +
        '• 승진·성장 전략: 묵묵한 실무에 그치지 말고 분기마다 성과와 개선 수치를 짧고 명확하게 공유하세요.\n' +
        '• 보완 과제: ' + ds.weak + '.';
    } else {
      body = '현재 입력하신 사주 원국(' + ctx.pillarLine + ')은 ' + ds.trait + '입니다. 뚜렷한 고민 문장이 없더라도 아래 16개 종합사주 챕터 전체를 통해 타고난 성향·재물·연애·직업·대운·1~12월 월별 흐름까지 한눈에 확인하실 수 있습니다.\n\n' +
        '• 지금 가장 먼저 챙길 3가지: ① 수면·체력 루틴 유지 ② 고정비와 현금흐름 점검 ③ 잘되는 일 2가지에 힘 모으기.';
    }

    return {
      title: '🎯 ' + m.label + (concern && concern.trim() ? '' : ' (종합 방향)'),
      text: qLine + body + '\n\n[집중 분석 범위] ' + m.guide
    };
  }


  // Deterministic date-seeded hash so SAME person on DIFFERENT date/week/month/year ALWAYS gets fresh guidance
  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }
  function getIsoWeekKey(d) {
    var dt = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var dayNum = dt.getUTCDay() || 7;
    dt.setUTCDate(dt.getUTCDate() + 4 - dayNum);
    var yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
    var wk = Math.ceil((((dt - yearStart) / 86400000) + 1) / 7);
    return dt.getUTCFullYear() + '-W' + (wk < 10 ? '0' + wk : wk);
  }
  function buildLivePeriods(res, dayLabel, domKo, dateOverride) {
    var d = dateOverride ? new Date(dateOverride) : new Date();
    var yyyy = d.getFullYear();
    var mm = d.getMonth() + 1;
    var dd = d.getDate();
    var dayKey = yyyy + '-' + (mm < 10 ? '0' + mm : mm) + '-' + (dd < 10 ? '0' + dd : dd);
    var wkKey = getIsoWeekKey(d);
    var moKey = yyyy + '-' + (mm < 10 ? '0' + mm : mm);
    var yrKey = String(yyyy);
    var base = dayLabel + '|' + domKo;

    var dailyPool = [
      '작은 일부터 하나씩 마무리하면 오후에 흐름이 크게 트이는 날입니다. 중요한 연락은 낮 시간에 가볍게 보내 보세요.',
      '말의 온도가 결과를 좌우하는 날입니다. 서두른 결론 대신 한 박자 쉬어 답하면 오해를 막고 신뢰를 얻습니다.',
      '새로운 아이디어보다 지금 손에 쥔 일의 디테일을 챙기면 실익이 큰 날입니다. 불필요한 지출은 내일로 미뤄 보세요.',
      '주변의 작은 도움이나 정보가 반가운 단서가 되는 날입니다. 평소 고마웠던 사람에게 짧은 안부를 건네 보세요.',
      '집중력이 높아 서류·정리·계획 수립에 유리합니다. 밤늦은 고민 대신 오늘 끝낼 핵심 2가지만 챙기세요.',
      '컨디션 관리가 곧 운을 지키는 날입니다. 무리한 약속은 줄이고 충분한 수분과 휴식으로 중심을 잡으세요.'
    ];
    var weeklyPool = [
      '이번 주는 확장보다 정돈이 빛납니다. 미뤄 둔 연락·정산·일정을 깔끔하게 비우면 다음 주 기회가 훨씬 선명해집니다.',
      '이번 주는 대인 소통에서 기회가 열립니다. 가볍고 성실한 태도로 만남에 임하면 좋은 연결고리가 남습니다.',
      '이번 주는 숫자와 기록을 챙길수록 손실이 줄어듭니다. 계약·지출·업무 우선순위를 표로 한 번 정리해 보세요.',
      '이번 주는 속도 조절이 핵심입니다. 피로 신호가 오면 과감히 쉬어 가야 하반기 체력과 판단력이 유지됩니다.'
    ];
    var monthlyPool = [
      '이달은 기반을 단단히 다지는 달입니다. 고정비 점검, 건강 루틴, 핵심 역량 보강에 힘을 쓰면 안정감이 올라갑니다.',
      '이달은 작은 실험과 새로운 만남이 유리합니다. 큰 돈을 걸기보다 가벼운 파일럿과 대화를 통해 가능성을 검증하세요.',
      '이달은 그동안 쌓아 온 노력이 평가받기 좋은 흐름입니다. 성과와 장점을 담백하게 기록하고 공유해 보세요.',
      '이달은 감정과 소비의 과열을 식히는 달입니다. 중요한 결정은 하루 이상 숙고한 뒤 움직이는 편이 안전합니다.'
    ];
    var yearlyPool = [
      '올해는 ‘선택과 집중’이 성과의 열쇠입니다. 잘되는 핵심 2가지에 힘을 모으고 불필요한 소모를 줄여 보세요.',
      '올해는 신뢰와 현금흐름이 가장 큰 자산이 되는 해입니다. 무리한 확장보다 지속 가능한 구조를 만드는 데 힘쓰세요.',
      '올해는 배움과 네트워크를 통해 한 단계 도약하기 좋은 흐름입니다. 작은 변화부터 꾸준히 실행해 보세요.'
    ];

    var dIdx = hashSeed(base + '|D|' + dayKey) % dailyPool.length;
    var wIdx = hashSeed(base + '|W|' + wkKey) % weeklyPool.length;
    var mIdx = hashSeed(base + '|M|' + moKey) % monthlyPool.length;
    var yIdx = hashSeed(base + '|Y|' + yrKey) % yearlyPool.length;

    return {
      dayKey: dayKey, wkKey: wkKey, moKey: moKey, yrKey: yrKey,
      text: '• 일간 (' + dayKey + '): ' + dailyPool[dIdx] + '\n' +
            '• 주간 (' + wkKey + '): ' + weeklyPool[wIdx] + '\n' +
            '• 월간 (' + moKey + '): ' + monthlyPool[mIdx] + '\n' +
            '• 연간 (' + yrKey + '): ' + yearlyPool[yIdx]
    };
  }


  var EN_EL_STYLE = {
    wood:  { name:'Wood',  trait:'a growth-driven builder who spots new possibilities quickly', weak:'narrowing your focus instead of opening too many paths at once', money:'long-term compounding, networks, education, and content-style income.', love:'You are drawn to partners who grow with you and share honest conversations about the future.', work:'planning, education, sales, branding, and marketing roles that expand over time' },
    fire:  { name:'Fire',  trait:'an expressive, warm catalyst who lifts the energy of any room', weak:'slowing down to check the numbers when emotions or speed run hot', money:'visibility-based income such as sales, media, content, branding, and client-facing work.', love:'Warmth and openness are your strengths; cooling down before tough talks keeps love lasting.', work:'sales, PR, media, content, service, and speaking roles' },
    earth: { name:'Earth', trait:'a grounded, dependable anchor who finishes what you commit to', weak:'holding on too long when change is due, or carrying everything alone', money:'steady recurring revenue, long-term savings, real assets, and trust-based brokerage.', love:'You show love through steady actions and reliability, valuing practical stability.', work:'operations, finance, management, brokerage, admin, and client care' },
    metal: { name:'Metal', trait:'a clear, principled decision-maker who cuts straight to what matters', weak:'avoiding overly rigid standards toward yourself and others', money:'contracts, commissions, technical precision, and structured professional work.', love:'You value respect and consistency over flash; softer expression deepens closeness.', work:'finance, contracts, QA, IT, engineering, strategy, and specialist roles' },
    water: { name:'Water', trait:'an adaptable, perceptive thinker who reads shifts beneath the surface', weak:'overthinking late at night and delaying clear decisions', money:'information, data, online platforms, distribution, consulting, and flow-based models.', love:'You sense emotions subtly; clear boundaries and trust keep your heart steady.', work:'research, analytics, consulting, IT, trade, global work, and content strategy' }
  };

  var EN_INTENT_LABELS = {
    job:'Job-Hunting Consultation', move:'Job Switch vs. Stay Consultation', business:'Business & Startup Consultation',
    wealth:'Wealth & Money Consultation', reunion:'Reunion & Recovery Consultation', marriage:'Marriage & Partner Consultation',
    love:'Love & Connection Consultation', relation:'Relationships & Family Consultation', health:'Wellness & Routine Consultation',
    career:'Career & Promotion Consultation', general:'Lifetime Saju Focus Guidance'
  };

  function generateEnglish(res, concernText, userName, dateOverride) {
    var dayObj = (res.pillars && res.pillars.day) || {};
    var yrObj  = (res.pillars && res.pillars.year) || {};
    var moObj  = (res.pillars && res.pillars.month) || {};
    var hrObj  = (res.pillars && res.pillars.hour) || {};
    var dayLabel = dayObj.text ? (dayObj.text + (dayObj.hanja ? ' (' + dayObj.hanja + ')' : '')) : 'Day Pillar';
    var pillarLine = 'Year ' + (yrObj.text || '-') + ' · Month ' + (moObj.text || '-') + ' · Day ' + dayLabel + (hrObj.text ? (' · Hour ' + hrObj.text) : ' · Hour Unknown');

    var elems = Array.isArray(res.elements) ? res.elements.slice() : [];
    elems.sort(function (a, b) { return (b.count || 0) - (a.count || 0); });
    var dom = elems[0] || { key:'earth', en:'Earth', han:'土', count:0 };
    var weak = elems[elems.length - 1] || { key:'water', en:'Water', han:'水', count:0 };
    var ds = EN_EL_STYLE[dom.key] || EN_EL_STYLE.earth;
    var ws = EN_EL_STYLE[weak.key] || EN_EL_STYLE.water;
    var domTxt = ds.name + ' (' + dom.han + ' ' + dom.count + ')';
    var weakTxt = ws.name + ' (' + weak.han + ' ' + weak.count + ')';
    var yyTxt = res.yinYang ? ('Yang ' + res.yinYang.yang + ' / Yin ' + res.yinYang.yin) : 'Balanced';
    var seunTxt = (res.luckNow && res.luckNow.seun && res.luckNow.seun.text) ? res.luckNow.seun.text : 'Current Year Pillar';
    var wolunTxt = (res.luckNow && res.luckNow.wolun && res.luckNow.wolun.text) ? res.luckNow.wolun.text : 'Current Month Pillar';

    var now = dateOverride ? new Date(dateOverride) : new Date();
    var curY = now.getFullYear(), curM = now.getMonth() + 1, curD = now.getDate();
    var dayKey = curY + '-' + (curM < 10 ? '0' + curM : curM) + '-' + (curD < 10 ? '0' + curD : curD);
    var wkKey = getIsoWeekKey(now);
    var moKey = curY + '-' + (curM < 10 ? '0' + curM : curM);
    var yrKey = String(curY);
    var birthY = parseInt((res.input && res.input.year) || '1990', 10);
    var ageNow = Math.max(15, curY - birthY);
    var base = dayLabel + '|' + dom.key;

    var dPool = [
      'Finish one small lingering task first to unlock momentum this afternoon. Send important messages calmly during daytime hours.',
      'Tone shapes outcomes today. Pause one breath before answering to avoid misunderstandings and build lasting trust.',
      'Focus on tightening details rather than chasing brand-new ideas. Hold off on non-essential spending until tomorrow.',
      'A casual conversation or tip could spark a helpful lead. Check in briefly with someone you appreciate.',
      'Strong focus favors paperwork, planning, and cleanup. Pick two priorities to complete today and leave late-night worries aside.',
      'Protect your energy first today. Trim unnecessary plans, hydrate, and keep your rhythm steady.'
    ];
    var wPool = [
      'This week rewards tidying up over expanding. Clear pending messages, bills, and schedules so next week opens clearly.',
      'Opportunities arise through honest, reliable communication this week. Show up consistently.',
      'Tracking numbers and writing terms down protects your gains this week. Review priorities once in a simple table.',
      'Pace yourself carefully this week. Resting before burnout keeps your judgment sharp.'
    ];
    var mPool = [
      'This month is for strengthening foundations: fixed expenses, health habits, and core skills.',
      'This month favors small, low-risk experiments and new conversations before committing big resources.',
      'This month helps steady effort earn recognition. Share clear, concise summaries of your wins.',
      'This month calls for cooling impulsive choices and sleeping on major decisions.'
    ];
    var yPool = [
      'This year rewards focus over breadth. Put energy into two proven tracks and trim draining extras.',
      'Trust and cash flow are your strongest assets this year. Build sustainable routines rather than chasing hype.',
      'Steady learning and reliable networks open a calm step forward this year.'
    ];

    var liveText =
      '• Daily (' + dayKey + '): ' + dPool[hashSeed(base + '|D|' + dayKey) % dPool.length] + '\n' +
      '• Weekly (' + wkKey + '): ' + wPool[hashSeed(base + '|W|' + wkKey) % wPool.length] + '\n' +
      '• Monthly (' + moKey + '): ' + mPool[hashSeed(base + '|M|' + moKey) % mPool.length] + '\n' +
      '• Yearly (' + yrKey + '): ' + yPool[hashSeed(base + '|Y|' + yrKey) % yPool.length];

    var intent = detectIntent(concernText);
    var qLine = (concernText && concernText.trim()) ? ('“' + esc(concernText.trim()) + '”\n\n') : '';
    var focusMap = {
      job: 'With Day Pillar ' + dayLabel + ' and ' + seunTxt + ', narrowing to 2–3 roles where your ' + ds.name + ' strength shines beats mass-applying.\n• Best-fit roles: ' + ds.work + '\n• Resume tip: Lead with 3–5 concrete numbers (results, speed, growth) instead of general effort.\n• Interview tip: Explain your problem-solving steps plainly rather than over-talking.',
      move: 'Rather than deciding on a tired day, your chart favors securing your next offer before resigning.\n• Check 3 factors: pay, 2-year career value, and team/energy fit. Move when at least 2 clearly improve.\n• Watch out for: ' + ds.weak + '.',
      business: 'Channel your ' + ds.name + ' energy into steady cash flow with low upfront fixed costs.\n• Test demand with 10 real paying customers before scaling.\n• Separate business and personal accounts, keep 6 months of buffer, and put any partnership terms in writing.',
      wealth: 'Lasting wealth comes from repeatable income systems, not one risky bet.\n• Income fit: ' + ds.money + '\n• Use a 24-hour pause before non-essential buys, separate emergency cash (3–6 months), and diversify calmly.',
      reunion: 'Without guaranteeing feelings or contact timing, calm emotional space helps both sides see clearly.\n• If reaching out, keep it to 1–2 light daytime sentences with zero pressure.\n• Before restarting, identify 1–2 old patterns to change so the cycle does not repeat.',
      marriage: 'Focus less on guessing a date and more on practical alignment.\n• Key match point: ' + ds.love + '\n• Confirm three core standards (habits, money, conflict style) across all seasons together.',
      love: 'Your warmth shines through steady pacing rather than rushing.\n• ' + ds.love + '\n• Favor low-pressure meetings through friends, hobbies, or daily routines; watch consistent behavior over instant sparks.',
      relation: 'Balance care with clear personal boundaries.\n• Use calm "fact · feeling · one request" phrasing instead of arguing late at night.\n• Keep money loans and guarantees clearly separated from friendship.',
      health: 'Without diagnosing illness, daily rhythm keeps your energy balanced.\n• Anchor 7 hours of sleep, steady hydration, light exercise 3x/week, and routine checkups.',
      career: 'Position yourself where ' + ds.name + ' strength is visible and rewarded.\n• Best-fit track: ' + ds.work + '\n• Record quarterly wins with clear metrics so promotions follow visible trust.',
      general: 'Your chart (' + pillarLine + ') reflects ' + ds.trait + '. Even without a specific question, all 16 chapters below map your temperament, love, wealth, career, 10-year flow, and monthly rhythm.\n• Top 3 anchors right now: steady sleep, cash-flow review, and focusing on two core strengths.'
    };

    var decLines = [];
    for (var i = 0; i < 10; i++) {
      var ph = (i < 3) ? 'Foundation & cash-flow stabilization' : (i < 6) ? 'Selective expansion & career growth' : 'Consolidation, risk reduction & steady harvest';
      decLines.push('• ' + (curY + i) + ' (Age ' + (ageNow + i) + '): ' + ph);
    }
    var moThemes = [
      'Set yearly priorities and trim fixed costs',
      'Refresh resumes, plans, and documents',
      'Open networking, outreach, and new applications',
      'Double-check contracts, taxes, and details',
      'Test small side projects or low-risk ideas',
      'Mid-year check: energy, savings, and pace',
      'Guard against burnout; pause hasty leaps',
      'Focus on top H2 targets with clear metrics',
      'Share visible results for recognition',
      'Tidy financial and relationship boundaries',
      'Invest in rest, learning, and calm reflection',
      'Year-end review, gratitude, and next-year map'
    ].map(function (mt, idx) {
      return '• ' + (idx + 1) + '/' + curY + ((idx + 1 === curM) ? ' [NOW]' : '') + ': ' + mt;
    });

    var elemDist = elems.map(function (e) { return (EN_EL_STYLE[e.key] ? EN_EL_STYLE[e.key].name : e.en) + ' ' + e.count; }).join(' · ');
    var chapters = [
      { h:'0. Live Period Fortune (Daily · Weekly · Monthly · Yearly)', t: liveText },
      { h:'1. Innate Personality & Temperament', t:'Centered on Day Pillar ' + dayLabel + ', you are ' + ds.trait + '. Your Yin-Yang balance is ' + yyTxt + ', giving you clear personal standards and quiet persistence.' },
      { h:'2. Five Elements & Four Pillars', t:'• Chart: ' + pillarLine + '\n• Elements: ' + (elemDist || 'Balanced') + '\n• Strongest: ' + domTxt + '  /  Support needed: ' + weakTxt },
      { h:'3. Strengths & Growth Edges', t:'• Strength: Reliable focus and practical judgment when goals are clear.\n• Growth edge: ' + ds.weak + '.' },
      { h:'4. Lifetime Flow', t:'Early years build discernment through experience; mid-to-later years reward accumulated skill, trust, and steady consistency.' },
      { h:'5. Love & Marriage', t: ds.love + ' Partners bringing ' + ws.name + ' balance—consistent words, calm conflict resolution, and respect—create lasting comfort.' },
      { h:'6. Wealth & Money Management', t: ds.money + ' Split living, emergency (3–6 months), and long-term accounts, and set clear risk limits before investing.' },
      { h:'7. Career & Aptitude', t:'Best-fit roles center on ' + ds.work + ', where autonomy and clear outcomes reward your effort.' },
      { h:'8. Job Hunting & Switching', t:'Quality beats volume. For switches, secure the next offer first and verify pay, 2-year growth, and team culture.' },
      { h:'9. Business & Entrepreneurship', t:'Keep fixed costs light, validate with real paying customers first, and document any partnership agreement before launch.' },
      { h:'10. Relationships & Family', t:'Depth beats crowd size. Speak softly with loved ones and keep clear boundaries around loans or guarantees.' },
      { h:'11. Life Stages by Age', t:'• 20s–30s: Skill building & financial habits\n• 40s: Balancing bigger roles, cash flow, and health\n• 50s+: Capital preservation, wellness, and calm rhythm' },
      { h:'12. Next 10-Year Flow (' + curY + '–' + (curY + 9) + ')', t: decLines.join('\n') },
      { h:'13. This Year (' + curY + ') Outlook', t:'Year Pillar: ' + seunTxt + ' · Month Pillar: ' + wolunTxt + '. Prioritize focus over breadth and protect your energy.' },
      { h:'14. Monthly Guide (Jan–Dec ' + curY + ')', t: moThemes.join('\n') },
      { h:'15. Key Cautions', t:'① Avoid big decisions when exhausted or upset.\n② Put key agreements in writing.\n③ Stay consistent with sleep, water, and checkups.' },
      { h:'16. Practical Life Advice', t:'1) Plan your top 3 weekly tasks each Sunday.\n2) Automate savings before spending.\n3) Choose words that protect trust over winning arguments.' }
    ];

    var titlePrefix = (userName && userName.trim()) ? (esc(userName.trim()) + ' · ') : '';
    var focusText = qLine + focusMap[intent];
    var totalLen = focusText.length + chapters.reduce(function (a, c) { return a + c.h.length + c.t.length; }, 0);
    return {
      ok: true,
      intent: intent,
      dayLabel: dayLabel,
      pillarLine: pillarLine,
      charCount: totalLen,
      title: titlePrefix + 'Fate Master Lifetime Saju & Focus Guidance',
      focus: { title: '🎯 ' + (EN_INTENT_LABELS[intent] || EN_INTENT_LABELS.general), text: focusText },
      chapters: chapters,
      disclaimer: DISCLAIMER_12.en,
      livePeriods: { dayKey: dayKey, wkKey: wkKey, moKey: moKey, yrKey: yrKey, text: liveText }
    };
  }


  function generateFromPack(res, concernText, langCode, userName, dateOverride) {
    var pk = (window.KSD_LIFETIME_PACKS && window.KSD_LIFETIME_PACKS[langCode]) || null;
    if (!pk) return generateEnglish(res, concernText, userName, dateOverride);
    var dayObj = (res.pillars && res.pillars.day) || {};
    var yrObj  = (res.pillars && res.pillars.year) || {};
    var moObj  = (res.pillars && res.pillars.month) || {};
    var hrObj  = (res.pillars && res.pillars.hour) || {};
    var dayLabel = dayObj.text ? (dayObj.text + (dayObj.hanja ? '(' + dayObj.hanja + ')' : '')) : 'Day';
    var pillarLine = (yrObj.text || '-') + ' · ' + (moObj.text || '-') + ' · ' + dayLabel + (hrObj.text ? (' · ' + hrObj.text) : '');
    var elems = Array.isArray(res.elements) ? res.elements.slice() : [];
    elems.sort(function (a, b) { return (b.count || 0) - (a.count || 0); });
    var dom = elems[0] || { key:'earth', han:'土', count:0 };
    var weak = elems[elems.length - 1] || { key:'water', han:'水', count:0 };
    var dk = pk.el[dom.key] + '(' + dom.han + ' ' + dom.count + ')';
    var wk = pk.el[weak.key] + '(' + weak.han + ' ' + weak.count + ')';
    var dt = pk.elTrait[dom.key] || pk.elTrait.earth;
    var ed = elems.map(function (e) { return (pk.el[e.key] || e.key) + ' ' + e.count; }).join(' · ');
    var yy = res.yinYang ? (res.yinYang.yang + ' / ' + res.yinYang.yin) : '-';
    var sTxt = (res.luckNow && res.luckNow.seun && res.luckNow.seun.text) ? res.luckNow.seun.text : '-';
    var wTxt = (res.luckNow && res.luckNow.wolun && res.luckNow.wolun.text) ? res.luckNow.wolun.text : '-';
    var now = dateOverride ? new Date(dateOverride) : new Date();
    var cy = now.getFullYear(), cm = now.getMonth() + 1, cd = now.getDate();
    var dk2 = cy + '-' + (cm < 10 ? '0' + cm : cm) + '-' + (cd < 10 ? '0' + cd : cd);
    var wk2 = getIsoWeekKey(now), mk2 = cy + '-' + (cm < 10 ? '0' + cm : cm), yk2 = String(cy);
    var birthY = parseInt((res.input && res.input.year) || '1990', 10);
    var ageN = Math.max(15, cy - birthY);
    var base = dayLabel + '|' + dom.key;
    var liveTxt =
      '• ' + pk.live[0] + ' (' + dk2 + '): ' + pk.liveD[hashSeed(base + '|D|' + dk2) % pk.liveD.length] + '\n' +
      '• ' + pk.live[1] + ' (' + wk2 + '): ' + pk.liveW[hashSeed(base + '|W|' + wk2) % pk.liveW.length] + '\n' +
      '• ' + pk.live[2] + ' (' + mk2 + '): ' + pk.liveM[hashSeed(base + '|M|' + mk2) % pk.liveM.length] + '\n' +
      '• ' + pk.live[3] + ' (' + yk2 + '): ' + pk.liveY[hashSeed(base + '|Y|' + yk2) % pk.liveY.length];
    var decArr = [];
    for (var i = 0; i < 10; i++) decArr.push('• ' + (cy + i) + ' (' + (ageN + i) + '): ' + pk.p3[i < 3 ? 0 : (i < 6 ? 1 : 2)]);
    var moArr = pk.mo.map(function (m, idx) { return '• ' + (idx + 1) + '/' + cy + ((idx + 1 === cm) ? ' ★' : '') + ': ' + m; });
    var MDB = window.MYEONGRI_DB || null;
    var ilju = (MDB && MDB.ILJU_60 && dayObj.hanja && MDB.ILJU_60[dayObj.hanja]) ? MDB.ILJU_60[dayObj.hanja].trait || '' : '';
    var fill = function (s) {
      return String(s || '').replace(/\{P\}/g, pillarLine).replace(/\{D\}/g, dayLabel).replace(/\{DT\}/g, dt)
        .replace(/\{ED\}/g, ed).replace(/\{DK\}/g, dk).replace(/\{WK\}/g, wk).replace(/\{W\}/g, pk.el[weak.key] || '')
        .replace(/\{YY\}/g, yy).replace(/\{S\}/g, sTxt).replace(/\{WM\}/g, wTxt).replace(/\{IL\}/g, ilju)
        .replace(/\{DEC\}/g, decArr.join('\n')).replace(/\{MOS\}/g, moArr.join('\n'));
    };
    var intent = detectIntent(concernText);
    var qLine = (concernText && concernText.trim()) ? ('“' + esc(concernText.trim()) + '”\n\n') : '';
    var fText = qLine + fill(pk.fBody);
    var chapters = [{ h: pk.h[0], t: liveTxt }];
    for (var c = 1; c <= 16; c++) chapters.push({ h: pk.h[c], t: fill(pk.ch['c' + c]) });
    var titlePrefix = (userName && userName.trim()) ? (esc(userName.trim()) + ' · ') : '';
    return {
      ok: true, intent: intent, dayLabel: dayLabel, pillarLine: pillarLine,
      charCount: fText.length + chapters.reduce(function (a, x) { return a + x.h.length + x.t.length; }, 0),
      title: titlePrefix + pk.title, chHdr: pk.chHdr,
      focus: { title: '🎯 ' + (pk.intents[intent] || pk.intents.general), text: fText },
      chapters: chapters, disclaimer: DISCLAIMER_12[langCode] || DISCLAIMER_12.en,
      livePeriods: { dayKey: dk2, wkKey: wk2, moKey: mk2, yrKey: yk2, text: liveTxt }
    };
  }

  function generate(res, concernText, langCode, userName, dateOverride) {
    if (!res || !res.ok) return { ok: false, error: (res && res.error) || (langCode === 'en' ? 'Please check your birth date.' : '생년월일 정보를 확인해 주세요.') };
    if (langCode === 'en') return generateEnglish(res, concernText, userName, dateOverride);
    if (langCode !== 'ko' && window.KSD_LIFETIME_PACKS && window.KSD_LIFETIME_PACKS[langCode]) return generateFromPack(res, concernText, langCode, userName, dateOverride);
    var dayObj = (res.pillars && res.pillars.day) || {};
    var yrObj  = (res.pillars && res.pillars.year) || {};
    var moObj  = (res.pillars && res.pillars.month) || {};
    var hrObj  = (res.pillars && res.pillars.hour) || {};
    var dayLabel = dayObj.text ? (dayObj.text + (dayObj.hanja ? '(' + dayObj.hanja + ')' : '')) : '원국 기준';
    var pillarLine = '연주 ' + (yrObj.text || '-') + ' · 월주 ' + (moObj.text || '-') + ' · 일주 ' + dayLabel + (hrObj.text ? (' · 시주 ' + hrObj.text) : ' · 시주 미입력');

    var elems = Array.isArray(res.elements) ? res.elements.slice() : [];
    elems.sort(function (a, b) { return (b.count || 0) - (a.count || 0); });
    var dom = elems[0] || { key: 'earth', ko: '토', han: '土', count: 0 };
    var weak = elems[elems.length - 1] || { key: 'water', ko: '수', han: '水', count: 0 };
    var ds = EL_STYLE[dom.key] || EL_STYLE.earth;
    var ws = EL_STYLE[weak.key] || EL_STYLE.water;
    var yyTxt = res.yinYang ? ('양 ' + res.yinYang.yang + ' / 음 ' + res.yinYang.yin) : '균형 참고';
    var seunTxt = (res.luckNow && res.luckNow.seun && res.luckNow.seun.text) ? res.luckNow.seun.text : '현재 세운';
    var wolunTxt = (res.luckNow && res.luckNow.wolun && res.luckNow.wolun.text) ? res.luckNow.wolun.text : '현재 월운';
    var relTxt = (res.relations && res.relations.length) ? res.relations.join(', ') : '큰 충돌 없이 차분하게 흐르는 구조';

    var MDB = window.MYEONGRI_DB || null;
    var ilju = (MDB && MDB.ILJU_60 && dayObj.hanja && MDB.ILJU_60[dayObj.hanja]) ? MDB.ILJU_60[dayObj.hanja] : null;
    var strength = (MDB && MDB.analyzeStrength) ? MDB.analyzeStrength(res) : null;
    var yong = (MDB && MDB.suggestYongshin) ? MDB.suggestYongshin(res, strength) : null;

    var now = new Date();
    var curY = now.getFullYear();
    var curM = now.getMonth() + 1;
    var birthY = parseInt((res.input && res.input.year) || '1990', 10);
    var ageNow = Math.max(15, curY - birthY);
    var elemDist = elems.map(function (e) { return e.ko + '(' + e.han + ') ' + e.count + '개'; }).join(' · ');

    var ctx = {
      dayLabel: dayLabel, pillarLine: pillarLine,
      domKo: dom.ko + '(' + dom.han + ' ' + dom.count + '개)',
      weakKo: weak.ko + '(' + weak.han + ' ' + weak.count + '개)',
      ds: ds, ws: ws, seunTxt: seunTxt, wolunTxt: wolunTxt
    };

    var intent = detectIntent(concernText);
    var focus = buildFocusedSection(intent, concernText, ctx);
    var liveP = buildLivePeriods(res, dayLabel, dom.ko, dateOverride);

    // 10-year flow anchored to actual birth year & current year
    var decLines = [];
    for (var i = 0; i < 10; i++) {
      var yN = curY + i;
      var ag = ageNow + i;
      var phase = (i < 3) ? '기반 정비·역량 축적·현금흐름 안정 구간' : (i < 6) ? '성과 확장·기회 선별·역할 도약 구간' : '결실 수확·리스크 축소·장기 안정화 구간';
      decLines.push('• ' + yN + '년 (만 ' + ag + '세): ' + phase + ' — ' + (i % 2 === 0 ? (dom.ko + ' 강점 실행') : (weak.ko + ' 균형 보완')));
    }

    var moThemes = [
      '연간 목표 설정 및 불필요한 고정비·일정 정리',
      '새 흐름 탐색, 서류·이력서·계획표 최신화',
      '대인 만남·영업·지원 기회 적극적으로 열기',
      '조건·계약서·숫자 꼼꼼히 확인하고 리스크 차단',
      '작은 프로젝트·부수입·관계 실험에 알맞은 달',
      '상반기 결산, 체력·감정·저축 비율 재조정',
      '과열·피로 주의, 큰 결정은 한 박자 늦추기',
      '하반기 핵심 목표 집중 및 실리 판단 강화',
      '그동안 쌓은 신뢰·성과가 평가로 이어지기 좋은 달',
      '재정·세무·관계 기준 정비 및 연말 대비',
      '휴식·학습·내면 정리로 다음 해를 준비하는 달',
      '한 해 총결산, 감사 표현 및 내년 방향 구상'
    ];
    var moLines = moThemes.map(function (mt, idx) {
      return '• ' + (idx + 1) + '월' + ((idx + 1 === curM) ? ' [현재]' : '') + ': ' + mt;
    });

    var chapters = [
      { h: '1. 타고난 성격과 기질', t: '일주 ' + dayLabel + '를 중심에 둔 당신은 ' + ds.trait + '입니다. ' + (ilju && ilju.trait ? (ilju.trait + ' ') : '') + '음양은 ' + yyTxt + ' 구조로, 평소에는 중심을 잘 잡다가도 스스로 납득이 되지 않는 일에는 에너지를 쓰기 싫어하는 뚜렷한 자기 기준을 지니고 있습니다.' },
      { h: '2. 오행 및 사주팔자 분석', t: '• 사주 원국: ' + pillarLine + '\n• 오행 분포: ' + (elemDist || '만세력 기준 균형') + '\n• 강한 기운: ' + ctx.domKo + '  /  보완 기운: ' + ctx.weakKo + '\n• 합·충 특징: ' + relTxt + (strength && strength.label ? ('\n• 신강·신약: ' + strength.label) : '') + (yong && yong.primary ? ('\n• 참고 용신: ' + yong.primary) : '') },
      { h: '3. 장점과 약점', t: '• 강점: 목표가 분명할 때 집중력과 책임감이 높고, 현실적인 판단으로 주변의 신뢰를 얻는 힘이 있습니다.\n• 보완할 점: ' + ds.weak + '. 피로가 쌓였을 때 혼자 해결하려 하기보다 일정을 나누고 쉬어 가는 연습이 인생 전반의 성과를 지켜 줍니다.' },
      { h: '4. 평생 인생 흐름', t: '초년에는 시행착오와 경험을 통해 나만의 기준을 찾는 시기이고, 중년으로 갈수록 쌓아 둔 전문성·신뢰·현실 감각이 결과로 이어지기 쉬운 대기만성형 흐름입니다. 남과 속도를 비교하기보다 내 리듬대로 꾸준히 축적할수록 후반전이 탄탄해집니다.' },
      { h: '5. 연애운과 결혼운', t: ds.love + ' 부족한 ' + weak.ko + ' 기운을 부드럽게 채워 주는 사람—말과 행동이 일관되고 갈등 상황에서 차분하게 대화할 줄 아는 상대—과 오래 편안한 인연을 만들기 쉽습니다. 결혼이나 장기 관계에서는 초반의 설렘보다 생활 습관·돈 관리·존중 태도를 우선 살펴보세요.' },
      { h: '6. 재물운과 금전 관리', t: ds.money + ' 평소 실용적으로 관리하다가도 스트레스 시기에 큰 지출이 나갈 수 있으니 생활비·비상금(3~6개월)·장기 자산 계좌를 분리해 두세요. 투자나 큰 지출 전에는 반드시 감내 가능한 손실 한도를 먼저 정하는 원칙이 중요합니다.' },
      { h: '7. 직업운과 적성', t: '가장 잘 맞는 핵심 직무 방향은 ' + ds.work + '입니다. 단순 반복보다 스스로 판단하고 고객·조직과 소통하며 결과를 만들어 내는 자리에서 만족도와 성과가 함께 올라갑니다.' },
      { h: '8. 취업운과 이직운', t: '취업·이직은 ‘지원 수’보다 ‘직무 적합도와 숫자 성과’가 좌우합니다. 현재 직장 이동을 고민할 때는 먼저 다음 선택지(오퍼)를 확보한 뒤 연봉·2년 뒤 경력·팀 문화 3가지 중 2가지 이상 확실히 좋아질 때 움직이는 안전 이직이 유리합니다.' },
      { h: '9. 사업운과 창업 성향', t: '초기 고정비가 큰 구조보다 소규모 테스트로 고객 지불 의사를 먼저 검증하는 사업 모델이 잘 맞습니다. 동업이 필요하다면 지분·역할·정산·철수 기준을 시작 전에 반드시 서면 계약으로 남겨 두세요.' },
      { h: '10. 인간관계와 가족관계', t: '겉으로 무리해서 넓은 인맥을 만들기보다 서로 신뢰가 통하는 소수의 깊은 관계에서 큰 힘을 얻습니다. 가까운 가족·동료일수록 말투를 한 단계 부드럽게 쓰고, 금전 거래나 보증에는 친분과 별개로 명확한 원칙을 지키세요.' },
      { h: '11. 연령대별 인생 흐름', t: '• 20~30대: 경험·기술·직무 기반을 다지는 탐색과 축적의 시기\n• 40대: 역할·책임·수입과 지출이 함께 커지는 중심 구간 (우선순위 선택과 건강 관리 핵심)\n• 50대 이후: 원금 보존·건강·편안한 인간관계·지속 가능한 현금흐름을 완성하는 안정 구간' },
      { h: '12. 향후 10년 대운 흐름 (' + curY + '~' + (curY + 9) + '년)', t: decLines.join('\n') },
            { h: '0. 실시간 기간별 운세 (일간 · 주간 · 월간 · 연간)', t: liveP.text },
      { h: '13. 올해(' + curY + '년) 운세', t: '현재 세운은 ' + seunTxt + ', 월운은 ' + wolunTxt + '입니다. 올해는 ‘무작정 넓히기’보다 ‘잘되는 2가지에 집중하고 불필요한 지출·감정 소모를 줄이기’가 가장 높은 체감 성과로 이어집니다.' },
      { h: '14. ' + curY + '년 1~12월 상세 월별 운세', t: moLines.join('\n') },
      { h: '15. 주의해야 할 사항', t: '① 피곤한 밤이나 감정 격앙 상태에서 큰 결정(퇴사·이별·큰 계약·무리한 투자)을 내리지 않기\n② 가까운 사이라도 구두 약속에 의존하지 말고 중요 조건은 기록으로 남기기\n③ 수면·수분·건강검진을 미루지 않고 몸의 신호를 미리 돌보기' },
      { h: '16. 인생에 도움이 되는 실천 조언', t: '1) 매주 일요일 10분: 다음 주 가장 중요한 일 3개만 적고 나머지는 비워 두기\n2) 수입이 들어오면 비상금·장기 저축을 먼저 자동 분리하고 나머지로 생활하기\n3) 관계가 흔들릴 때는 ‘이겨 먹는 말’ 대신 ‘관계를 지키는 한 문장’을 고르기' }
    ];

    var disc = DISCLAIMER_12[langCode] || DISCLAIMER_12.en;
    var titlePrefix = (userName && userName.trim()) ? (esc(userName.trim()) + ' · ') : '';
    var fullTextLen = focus.text.length + chapters.reduce(function (acc, c) { return acc + c.h.length + c.t.length; }, 0);

    return {
      ok: true,
      intent: intent,
      dayLabel: dayLabel,
      pillarLine: pillarLine,
      charCount: fullTextLen,
      title: titlePrefix + '운명의 도령 평생사주 & 고민 집중 상담',
      focus: focus,
      livePeriods: liveP,
      chapters: chapters,
      disclaimer: disc
    };
  }

  function renderHtml(out) {
    if (!out || !out.ok) return '<div style="color:#FCA5A5;font-size:14px;">' + esc((out && out.error) || '생년월일을 확인해 주세요.') + '</div>';
    var h = '<div class="ksd-ef-out-h" style="color:#F5C542;font-size:18px;font-weight:800;margin-bottom:10px;">' + out.title + '</div>';
    h += '<div class="ksd-ef-sec" style="border:1px solid rgba(245,197,66,.58);background:rgba(245,197,66,.08);border-radius:12px;padding:14px;margin-top:10px;">' +
      '<div class="ksd-ef-sech" style="color:#F5C542;font-weight:800;font-size:15px;margin-bottom:6px;">' + out.focus.title + '</div>' +
      '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14px;line-height:1.72;white-space:pre-line;">' + out.focus.text + '</div></div>';
    var _chHdr = out.chHdr || ((out.title && out.title.indexOf('Fate Master') >= 0) ? '📘 Full Lifetime Saju · 16 Chapters' : '📘 상세 종합사주 16챕터');
    h += '<div style="margin:18px 0 8px;padding-top:14px;border-top:1px solid rgba(232,213,163,.22);color:#F5C542;font-weight:800;font-size:16px;">' + _chHdr + '</div>';
    out.chapters.forEach(function (c) {
      h += '<div class="ksd-ef-sec" style="margin-top:10px;padding:12px 14px;border-radius:12px;background:#0F1322;border:1px solid rgba(232,213,163,.18);">' +
        '<div class="ksd-ef-sech" style="color:#E8D5A3;font-weight:800;font-size:14.5px;margin-bottom:5px;">' + c.h + '</div>' +
        '<div class="ksd-ef-sect" style="color:#E5E7EB;font-size:13.8px;line-height:1.7;white-space:pre-line;">' + c.t + '</div></div>';
    });
    h += '<div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);color:rgba(232,213,163,.78);font-size:12px;line-height:1.5;">' + out.disclaimer + '</div>';
    return h;
  }

  window.KSD_LIFETIME_ENGINE = {
    detectIntent: detectIntent,
    buildLivePeriods: buildLivePeriods,
    generate: generate,
    renderHtml: renderHtml,
    INTENT_META: INTENT_META,
    DISCLAIMER_12: DISCLAIMER_12
  };
})();
