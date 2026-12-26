/* K-SAJU DESTINY — Myeongrihak (Classical Saju) Structured Knowledge Base v1.0.0
 * Zero paid APIs. Pure structured interpretation database + AI report payload builder.
 * Schools note: Strength (신강·신약), Gyeokguk (격국), and Yongshin (용신) differ across
 * classical schools (억부/조후/격국/전왕). This module transparently states the rule used.
 */
(function () {
  'use strict';

  var STEMS_10 = {
    '甲': { ko:'갑목', el:'wood',  yy:'yang', image:'큰 나무', trait:'정직하고 곧은 추진력, 개척과 리더십', shadow:'고집·유연성 부족' },
    '乙': { ko:'을목', el:'wood',  yy:'yin',  image:'덩굴·화초', trait:'부드러운 적응력, 끈기와 세심한 관계 감각', shadow:'주변 시선에 흔들림' },
    '丙': { ko:'병화', el:'fire',  yy:'yang', image:'태양', trait:'밝은 표현력, 공정하고 시원한 에너지', shadow:'성급함·지속력 저하' },
    '丁': { ko:'정화', el:'fire',  yy:'yin',  image:'촛불·등불', trait:'섬세한 통찰, 집중력과 따뜻한 헌신', shadow:'내면 긴장·감정 소모' },
    '戊': { ko:'무토', el:'earth', yy:'yang', image:'큰 산', trait:'묵직한 신뢰, 중심을 잡는 포용과 인내', shadow:'변화 지연·고지식함' },
    '己': { ko:'기토', el:'earth', yy:'yin',  image:'기름진 흙', trait:'실용적 관리력, 살뜰한 배려와 안정 감각', shadow:'걱정 과다·우유부단' },
    '庚': { ko:'경금', el:'metal', yy:'yang', image:'원석·강철', trait:'결단력과 의리, 원칙 중심의 돌파력', shadow:'직설적 표현·충돌' },
    '辛': { ko:'신금', el:'metal', yy:'yin',  image:'보석·정밀금', trait:'예리한 분별력, 완성도와 미적 감각', shadow:'완벽주의·민감함' },
    '壬': { ko:'임수', el:'water', yy:'yang', image:'큰 바다', trait:'넓은 시야, 유연한 기획과 정보 흡수력', shadow:'산만함·감정 기복' },
    '癸': { ko:'계수', el:'water', yy:'yin',  image:'단비·샘물', trait:'깊은 직관, 치밀한 관찰과 공감 능력', shadow:'생각 과다·소극성' }
  };

  var BRANCHES_12 = {
    '子': { ko:'자수', el:'water', season:'겨울', time:'23~01시', hidden:['壬','癸'], note:'지혜·응축·새로운 순환의 시작' },
    '丑': { ko:'축토', el:'earth', season:'늦겨울', time:'01~03시', hidden:['癸','辛','己'], note:'인내·축적·묵묵한 준비' },
    '寅': { ko:'인목', el:'wood',  season:'초봄', time:'03~05시', hidden:['戊','丙','甲'], note:'발동·개척·강한 상승 기운' },
    '卯': { ko:'묘목', el:'wood',  season:'봄', time:'05~07시', hidden:['甲','乙'], note:'성장·조율·섬세한 확장' },
    '辰': { ko:'진토', el:'earth', season:'늦봄', time:'07~09시', hidden:['乙','癸','戊'], note:'변화·중재·포괄적 실행' },
    '巳': { ko:'사화', el:'fire',  season:'초여름', time:'09~11시', hidden:['戊','庚','丙'], note:'표현·이동·지적 활동성' },
    '午': { ko:'오화', el:'fire',  season:'한여름', time:'11~13시', hidden:['丙','己','丁'], note:'정점·열정·대외적 존재감' },
    '未': { ko:'미토', el:'earth', season:'늦여름', time:'13~15시', hidden:['丁','乙','己'], note:'숙성·배려·마무리 점검' },
    '申': { ko:'신금', el:'metal', season:'초가을', time:'15~17시', hidden:['戊','壬','庚'], note:'전환·실무·기민한 판단' },
    '酉': { ko:'유금', el:'metal', season:'가을', time:'17~19시', hidden:['庚','辛'], note:'정교함·기준·완결성' },
    '戌': { ko:'술토', el:'earth', season:'늦가을', time:'19~21시', hidden:['辛','丁','戊'], note:'수호·신념·결실 보관' },
    '亥': { ko:'해수', el:'water', season:'초겨울', time:'21~23시', hidden:['戊','甲','壬'], note:'휴식·탐구·내면 확장' }
  };

  var TEN_GODS_10 = {
    '비견': '주체성·독립심·동료 의식 (과하면 고집과 경쟁 심화)',
    '겁재': '추진력·승부욕·확장성 (과하면 충동 소비·협업 마찰)',
    '식신': '표현·생산·꾸준한 재능 발휘 (생활 안정과 전문성)',
    '상관': '창의·언변·기존 틀을 깨는 감각 (과하면 직설·구설 주의)',
    '편재': '유동 자산·사업 감각·넓은 인맥 (과하면 투기성 경계)',
    '정재': '성실한 축적·실속·안정적 재무 관리',
    '편관': '책임감·돌파력·위기 관리 (과하면 압박·긴장)',
    '정관': '원칙·신뢰·조직 내 성장과 명예',
    '편인': '직관·연구·독창적 학습 (과하면 생각 과다)',
    '정인': '배움·포용·지식과 문서·후원 운'
  };

  var STAGE_12 = {
    '장생':'새로운 시작과 학습, 주변 도움의 기운',
    '목욕':'감성과 매력, 변화와 표현이 활발한 시기',
    '관대':'자기 기준이 서고 사회로 나서는 성장기',
    '건록':'실력이 단단해지고 자립력이 커지는 시기',
    '제왕':'에너지가 정점에 이르러 주도권이 강한 시기',
    '쇠':'무리한 확장보다 노하우와 내실을 다지는 시기',
    '병':'감수성이 예민해지고 휴식과 정리가 필요한 시기',
    '사':'겉보다 내면의 의미를 깊이 탐구하는 시기',
    '묘':'자원과 경험을 차분히 저장·관리하는 시기',
    '절':'기존 흐름을 정리하고 전환을 준비하는 시기',
    '태':'새 가능성이 씨앗처럼 잉태되는 기획기',
    '양':'차근차근 힘을 기르며 안정적으로 준비하는 시기'
  };

  var STEM_COMBINE_5 = [['甲','己','토화'],['乙','庚','금화'],['丙','辛','수화'],['丁','壬','목화'],['戊','癸','화화']];
  var BRANCH_COMBINE_6 = [['子','丑','토'],['寅','亥','목'],['卯','戌','화'],['辰','酉','금'],['巳','申','수'],['午','未','화/토']];
  var SAMHAP_4 = [['申','子','辰','수국'],['亥','卯','未','목국'],['寅','午','戌','화국'],['巳','酉','丑','금국']];
  var BANGHAP_4 = [['寅','卯','辰','동방 목'],['巳','午','未','남방 화'],['申','酉','戌','서방 금'],['亥','子','丑','북방 수']];
  var CHUNG_6 = [['子','午'],['丑','未'],['寅','申'],['卯','酉'],['辰','戌'],['巳','亥']];
  var HYUNG_PA_HAE = {
    hyung: [['寅','巳','申','삼형'],['丑','戌','未','삼형'],['子','卯','상형']],
    pa: [['子','酉'],['丑','辰'],['寅','亥'],['卯','午'],['巳','申'],['未','戌']],
    hae: [['子','未'],['丑','午'],['寅','巳'],['卯','辰'],['申','亥'],['酉','戌']]
  };

  // Build all 60 distinct Ilju (60갑자) records cleanly from stems & branches
  var STEM_KEYS = Object.keys(STEMS_10);
  var BR_KEYS = Object.keys(BRANCHES_12);
  var ILJU_60 = {};
  for (var i = 0; i < 60; i++) {
    var sk = STEM_KEYS[i % 10], bk = BR_KEYS[i % 12];
    var s = STEMS_10[sk], b = BRANCHES_12[bk];
    ILJU_60[sk + bk] = {
      idx: i + 1,
      stem: sk, branch: bk,
      label: s.ko + '·' + b.ko,
      core: s.image + ' 위의 ' + b.season + ' 기운 — ' + s.trait + '과 ' + b.note + '이 결합된 일주',
      caution: s.shadow
    };
  }

  function analyzeStrength(saju) {
    if (!saju || !saju.ok) return null;
    var dk = saju.pillars.day.stemEl.key;
    var prodMap = { wood:'water', fire:'wood', earth:'fire', metal:'earth', water:'metal' };
    var supportKeys = [dk, prodMap[dk]];
    var support = 0, drain = 0;
    saju.elements.forEach(function (e) {
      if (supportKeys.indexOf(e.key) >= 0) support += e.count;
      else drain += e.count;
    });
    var monthEl = saju.pillars.month.branchEl.key;
    var deukryung = supportKeys.indexOf(monthEl) >= 0;
    var score = support + (deukryung ? 1.5 : 0);
    var label = score >= 5 ? '신강(身強) 경향' : (score <= 3.5 ? '신약(身弱) 경향' : '중화(中和) 경향');
    return {
      label: label,
      score: score,
      deukryung: deukryung,
      supportCount: support,
      drainCount: drain,
      schoolNote: '억부 기준 간이 지표(월령 득령 + 아군/적군 오행 수)입니다. 조후·종격·전왕격 등 학파별 해석 차이가 있을 수 있습니다.'
    };
  }

  function suggestYongshin(saju, strength) {
    if (!saju || !saju.ok) return null;
    var sorted = saju.elements.slice().sort(function (a, b) { return a.count - b.count; });
    var weakest = sorted[0], strongest = sorted[sorted.length - 1];
    return {
      primary: weakest.ko + '(' + weakest.han + ')',
      balanceNote: (strength && strength.label.indexOf('신강') >= 0)
        ? '과한 ' + strongest.ko + ' 기운을 덜어 주고 상대적으로 적은 ' + weakest.ko + ' 흐름을 보완하는 방향이 유리합니다.'
        : '원국에서 부족한 ' + weakest.ko + ' 기운을 채워 중심을 세우는 방향이 유리합니다.',
      schoolNote: '학파별(억부·조후·병약·통관)로 용신·희신이 다를 수 있어 단일 단정을 피합니다.'
    };
  }

  function detectGyeokguk(saju) {
    if (!saju || !saju.ok) return null;
    var mb = saju.pillars.month.branchH;
    var bInfo = BRANCHES_12[mb];
    var mainHidden = saju.pillars.month.hidden && saju.pillars.month.hidden[saju.pillars.month.hidden.length - 1];
    var g = mainHidden ? mainHidden.god : '미정';
    var name = (g === '비견') ? '건록격' : (g === '겁재') ? '양인격' : (g + '격');
    return {
      name: name,
      monthBranch: mb + (bInfo ? '(' + bInfo.ko + ')' : ''),
      note: '월지 본기 십성 기준(8정격+건록/양인) 참고 분류이며, 투간 여부·합화·학파에 따라 달라집니다.'
    };
  }

  function buildAiReportPayload(saju, productKey) {
    if (!saju || !saju.ok) return null;
    var iljuKey = saju.pillars.day.hanja;
    var strength = analyzeStrength(saju);
    var yongshin = suggestYongshin(saju, strength);
    var gyeok = detectGyeokguk(saju);
    return {
      schemaVersion: '1.0.0',
      productKey: productKey || 'lifetime',
      pillars: saju.pillars,
      elements: saju.elements,
      relations: saju.relations,
      daeun: saju.daeun,
      luckNow: saju.luckNow,
      iljuProfile: ILJU_60[iljuKey] || null,
      strength: strength,
      yongshin: yongshin,
      gyeokguk: gyeok,
      guardrails: [
        '미래 사건·수익·질병·사망·재회 성공을 확정적으로 단언하지 말 것',
        '학파별(억부·조후·격국) 차이를 존중할 것',
        '반복 문장으로 분량을 늘리지 말고 실제 원국 근거를 연결할 것'
      ]
    };
  }

  window.MYEONGRI_DB = {
    version: '1.0.0',
    STEMS_10: STEMS_10,
    BRANCHES_12: BRANCHES_12,
    ILJU_60: ILJU_60,
    TEN_GODS_10: TEN_GODS_10,
    STAGE_12: STAGE_12,
    STEM_COMBINE_5: STEM_COMBINE_5,
    BRANCH_COMBINE_6: BRANCH_COMBINE_6,
    SAMHAP_4: SAMHAP_4,
    BANGHAP_4: BANGHAP_4,
    CHUNG_6: CHUNG_6,
    HYUNG_PA_HAE: HYUNG_PA_HAE,
    analyzeStrength: analyzeStrength,
    suggestYongshin: suggestYongshin,
    detectGyeokguk: detectGyeokguk,
    buildAiReportPayload: buildAiReportPayload
  };
})();
