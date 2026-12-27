/* K-SAJU DESTINY — Deep Personalized Analysis Engine v1.0.0
 * Zero paid APIs. Uses real ManseryeokEngine v2.0.0 output only (pillars, elements, relations, daeun, luckNow).
 * No absolute/deterministic claims about future events or guaranteed reconciliation.
 */
(function () {
  'use strict';

  var EL_PROFILE = {
    wood:  { ko:'목(木)', en:'Wood',  trait:'성장과 기획, 새로운 일을 시작하는 추진력', career:'기획·교육·콘텐츠·브랜딩·디자인·창업', wealth:'꾸준히 키우는 장기 자산형', love:'배려와 함께 성장하는 관계를 중시', conflict:'고집이 세지거나 서두를 때 마찰' },
    fire:  { ko:'화(火)', en:'Fire',  trait:'열정과 표현력, 사람들을 이끄는 밝은 에너지', career:'영업·마케팅·미디어·공연·상담·리더십', wealth:'기회를 빠르게 포착하는 확장형', love:'솔직한 감정 표현과 설렘을 중시', conflict:'감정 기복이나 성급한 말로 오해' },
    earth: { ko:'토(土)', en:'Earth', trait:'신뢰와 안정감, 중심을 잡아 주는 포용력', career:'관리·부동산·운영·중재·금융·제조', wealth:'안정적 축적과 리스크 관리형', love:'변함없는 신뢰와 생활의 안정을 중시', conflict:'속마음을 참고 쌓아 두다 늦게 표현' },
    metal: { ko:'금(金)', en:'Metal', trait:'결단력과 원칙, 깔끔한 정리와 실행력', career:'엔지니어링·법률·회계·분석·품질·전문직', wealth:'효율과 기준이 분명한 수익 관리형', love:'존중과 선을 지키는 성숙한 관계', conflict:'직설적인 표현이 차갑게 들릴 수 있음' },
    water: { ko:'수(水)', en:'Water', trait:'지혜와 유연성, 상황을 읽는 직관과 적응력', career:'연구·IT·무역·유통·컨설팅·글쓰기', wealth:'흐름을 읽고 분산하는 유연형', love:'깊은 대화와 정서적 교감을 중시', conflict:'생각이 많아 결정이 늦어지거나 거리감' }
  };

  var UI_I18N = {
    en:     { hdr:'Personalized Saju Analysis (9 Products)', free:'Free', paid:'Paid Detail', lock:'Full 15+ section report unlocked after purchase (no guaranteed predictions).', disc:'Traditional Saju self-reflection content — not a guaranteed forecast.', tabs:['Lifetime','Love','Wealth/Biz','Reunion','Career','Match','Free Daily','10Y Luck','2027'] },
    ko:     { hdr:'내 만세력 기반 9개 대표 심층 분석', free:'무료 미리보기', paid:'심층 정밀 리포트', lock:'광고 1회 시청 후 상세 챕터 전체가 무료로 열립니다 (미래·재회 확정 단정 없음).', disc:'전통 명리학 기반 오락·자기성찰 콘텐츠이며 미래 사건을 확정 예측하지 않습니다.', tabs:['평생사주','연애운','재물·사업','재회운','직업운','궁합','무료운세','10년대운','2027신년'] },
    ja:     { hdr:'四柱推命ベース 9大詳細鑑定', free:'無料プレビュー', paid:'有料詳細レポート', lock:'購入後に全チャプターが解放されます。', disc:'自己理解のための伝統占術コンテンツです。', tabs:['生涯鑑定','恋愛運','財運・事業','復縁運','仕事運','相性','無料運勢','10年大運','2027年'] },
    'zh-CN':{ hdr:'基于八字的9大深度分析', free:'免费预览', paid:'付费完整报告', lock:'购买后解锁全部章节（不作绝对预测）。', disc:'传统命理自我探索内容，仅供参考。', tabs:['终身八字','恋爱运','财运事业','复合运','职业运','合盘','免费运势','十年大运','2027年运'] },
    'zh-TW':{ hdr:'基於八字的9大深度分析', free:'免費預覽', paid:'付費完整報告', lock:'購買後解鎖全部章節（不作絕對預測）。', disc:'傳統命理自我探索內容，僅供參考。', tabs:['終身八字','戀愛運','財運事業','復合運','職業運','合盤','免費運勢','十年大運','2027年運'] },
    es:     { hdr:'Análisis Saju Personalizado (9 Productos)', free:'Gratis', paid:'Informe Completo', lock:'El informe detallado completo se desbloquea tras la compra.', disc:'Contenido de autorreflexión tradicional sin predicciones garantizadas.', tabs:['Vida','Amor','Riqueza','Reencuentro','Carrera','Pareja','Hoy','10 Años','2027'] },
    pt:     { hdr:'Análise Saju Personalizada (9 Produtos)', free:'Grátis', paid:'Relatório Completo', lock:'Relatório detalhado completo desbloqueado após compra.', disc:'Conteúdo tradicional de autorreflexão sem garantias futuras.', tabs:['Vida','Amor','Riqueza','Reconciliação','Carreira','Casal','Hoje','10 Anos','2027'] },
    fr:     { hdr:'Analyse Saju Personnalisée (9 Produits)', free:'Gratuit', paid:'Rapport Complet', lock:'Rapport détaillé complet débloqué après achat.', disc:'Contenu d’introspection traditionnelle sans prédictions garanties.', tabs:['Vie','Amour','Richesse','Retrouvailles','Carrière','Couple','Jour','10 Ans','2027'] },
    de:     { hdr:'Persönliche Saju-Analyse (9 Produkte)', free:'Gratis', paid:'Detailbericht', lock:'Vollständiger Bericht nach Kauf freigeschaltet.', disc:'Traditionelle Selbstreflexion ohne Garantievorhersagen.', tabs:['Leben','Liebe','Finanzen','Wiedersehen','Karriere','Match','Heute','10 Jahre','2027'] },
    th:     { hdr:'วิเคราะห์ซาจูเฉพาะบุคคล (9 บริการ)', free:'ฟรี', paid:'รายงานละเอียด', lock:'ปลดล็อกรายงานฉบับเต็มหลังสั่งซื้อ', disc:'เนื้อหาเพื่อการสะท้อนตนเอง ไม่รับประกันเหตุการณ์ในอนาคต', tabs:['ชีวิต','ความรัก','การเงิน','คืนดี','การงาน','สมพงศ์','รายวัน','10 ปี','2027'] },
    vi:     { hdr:'Phân Tích Tứ Trụ Cá Nhân (9 Dịch Vụ)', free:'Miễn phí', paid:'Báo Cáo Chi Tiết', lock:'Mở khóa toàn bộ chương sau khi mua.', disc:'Nội dung chiêm nghiệm truyền thống, không cam kết tương lai.', tabs:['Trọn đời','Tình yêu','Tài lộc','Tái hợp','Sự nghiệp','Hợp đôi','Hôm nay','10 Năm','2027'] },
    id:     { hdr:'Analisis Saju Personal (9 Produk)', free:'Gratis', paid:'Laporan Lengkap', lock:'Laporan lengkap terbuka setelah pembelian.', disc:'Konten refleksi diri tradisional tanpa jaminan masa depan.', tabs:['Seumur Hidup','Asmara','Rezeki','Balikan','Karier','Cocok','Harian','10 Tahun','2027'] }
  };

  function elKeyOf(saju) {
    var k = saju && saju.pillars && saju.pillars.day && saju.pillars.day.stemEl && saju.pillars.day.stemEl.key;
    return EL_PROFILE[k] ? k : 'wood';
  }
  function domWeak(saju) {
    var arr = (saju && saju.elements) ? saju.elements.slice() : [];
    arr.sort(function (a, b) { return b.count - a.count; });
    var dom = arr[0] || { key: 'wood', ko: '목', count: 0 };
    var weak = arr[arr.length - 1] || { key: 'water', ko: '수', count: 0 };
    return { dom: dom, weak: weak };
  }
  function monthEnergy(mIdx) {
    var keys = ['water', 'earth', 'wood', 'wood', 'earth', 'fire', 'fire', 'earth', 'metal', 'metal', 'earth', 'water'];
    var themes = ['정리·재충전', '기반 다지기', '새 시작·기획', '확장·교류', '균형·점검', '활발한 표현', '추진·성과', '마무리·조율', '선택과 집중', '결실·정산', '리스크 점검', '회고·설계'];
    return { el: EL_PROFILE[keys[mIdx % 12]], theme: themes[mIdx % 12] };
  }

  function generate(key, saju, extra) {
    if (!saju || !saju.ok) return { ok: false, sections: [] };
    var dk = elKeyOf(saju);
    var p = EL_PROFILE[dk];
    var dw = domWeak(saju);
    var wp = EL_PROFILE[dw.weak.key] || EL_PROFILE.water;
    var dp = EL_PROFILE[dw.dom.key] || p;
    var yy = saju.yinYang.yang + '양 / ' + saju.yinYang.yin + '음';
    var dayTxt = saju.pillars.day.text + '(' + saju.pillars.day.hanja + ')';
    var yrTxt = saju.pillars.year.text + ' · 월주 ' + saju.pillars.month.text;
    var relTxt = (saju.relations && saju.relations.length) ? saju.relations.join(', ') : '뚜렷한 합·충이 적어 비교적 잔잔한 구조';

    var MDB = window.MYEONGRI_DB || null;
    var ilju = (MDB && MDB.ILJU_60 && MDB.ILJU_60[saju.pillars.day.hanja]) || null;
    var strength = (MDB && MDB.analyzeStrength) ? MDB.analyzeStrength(saju) : null;
    var yongshin = (MDB && MDB.suggestYongshin) ? MDB.suggestYongshin(saju, strength) : null;
    var gyeok = (MDB && MDB.detectGyeokguk) ? MDB.detectGyeokguk(saju) : null;
    if (MDB && MDB.buildAiReportPayload) {
      window.LAST_AI_REPORT_PAYLOAD = MDB.buildAiReportPayload(saju, key);
    }
    var mdbLine = '';
    if (ilju) mdbLine += '일주(' + saju.pillars.day.hanja + '): ' + ilju.core + ' (주의: ' + ilju.caution + '). ';
    if (strength) mdbLine += '강약: ' + strength.label + ' (득령 ' + (strength.deukryung ? 'O' : 'X') + ', 생조 ' + strength.supportCount + ' / 설극 ' + strength.drainCount + '). ';
    if (gyeok) mdbLine += '격국: ' + gyeok.name + ' (월지 ' + gyeok.monthBranch + '). ';
    if (yongshin) mdbLine += '균형 오행(용신 참고): ' + yongshin.primary + ' — ' + yongshin.balanceNote;

    if (key === 'lifetime') {
      return {
        ok: true, title: '평생 종합사주 — ' + dayTxt, isFree: false,
        sections: [
          { h: '1. 전문 명리 종합 근거 (60갑자·강약·격국·용신)', t: mdbLine || ('일간 ' + dayTxt + ' · ' + p.ko + ' 중심 분석') },
          { h: '2. 타고난 성향 (무료)', t: '일간 ' + dayTxt + ' · ' + p.ko + ' 기운을 중심에 두어 ' + p.trait + '이 돋보입니다. 음양은 ' + yy + ' 구조이며 강한 오행은 ' + dp.ko + '(' + dw.dom.count + '개), 보완 오행은 ' + wp.ko + '(' + dw.weak.count + '개)입니다.' },
          { h: '3~15챕터 목차 (심층 정밀 리포트 구성)', t: '3.오행 균형 · 4.음양 조화 · 5.십성 구조 · 6.십이운성 · 7.지장간 · 8.합·충·형·파·해 · 9.재물운 · 10.직업·적성 · 11.연애·결혼 · 12.인간관계 · 13.초년~말년 흐름 · 14.10년 대운 · 15.향후 세운 행동 가이드', locked: true },
          { h: '2. 인생 전체 흐름 (무료)', t: '연주 ' + yrTxt + '의 조화와 ' + relTxt + ' 특징을 바탕으로, 초년보다 자기 기준이 선명해지는 시기에 강점이 크게 살아납니다.' },
          { h: '3. 재물운 · 4. 직업운 · 5. 연애/결혼 · 6. 대운 (유료)', t: p.wealth + ' / 적성: ' + p.career + ' / 관계: ' + p.love + ' — 유료 리포트에서 대운별 전환점 상세 해석을 확인합니다.', locked: true }
        ]
      };
    }
    if (key === 'love') {
      return {
        ok: true, title: '연애운 — ' + dayTxt, isFree: false,
        sections: [
          { h: '1. 연애 성향 (무료)', t: p.love + ' 경향이 강합니다. 갈등 상황에서는 ' + p.conflict + ' 패턴을 미리 알아두면 관계가 훨씬 부드러워집니다.' },
          { h: '2. 인연·이상형 (무료)', t: '부족한 ' + wp.ko + ' 에너지를 채워 주는 ' + wp.trait + ' 성향의 사람과 자연스럽게 균형이 맞습니다.' },
          { h: '3. 시기별 연애 흐름 (유료)', t: '현재 세운(' + saju.luckNow.seun.text + ')과 월운(' + saju.luckNow.wolun.text + ')을 결합한 분기별 인연 타이밍 상세 분석.', locked: true }
        ]
      };
    }
    if (key === 'wealth' || key === 'business') {
      return {
        ok: true, title: '재물·사업운 — ' + dayTxt, isFree: false,
        sections: [
          { h: '1. 재물 성향 (무료)', t: p.wealth + ' 스타일입니다. 강한 ' + dp.ko + ' 기운을 강점으로 쓰되, ' + wp.ko + ' 영역(리스크 분산·보완 파트너십)을 챙기면 안정성이 높아집니다.' },
          { h: '2. 사업 적성 (무료)', t: '잘 맞는 분야: ' + p.career + '. 수익 결정은 감정이 아니라 체크리스트 기준으로 내릴 때 성과가 오래갑니다.' },
          { h: '3. 재물운 흐름 (유료)', t: '대운·세운 기반 투자/확장/보수 운영 시기별 가이드 (수익 보장 없음).', locked: true }
        ]
      };
    }
    if (key === 'reunion') {
      return {
        ok: true, title: '재회운 성찰 — ' + dayTxt, isFree: false,
        sections: [
          { h: '1. 관계 성향 (무료)', t: p.love + ' 특성상 이별 뒤에도 의미를 오래 되짚는 편입니다. (' + yy + ')' },
          { h: '2. 반복되기 쉬운 갈등 요인 (무료)', t: p.conflict + ' / 원국 상호작용: ' + relTxt + '. 누가 옳고 그르다기보다 서로 다른 속도 차이를 이해하는 것이 핵심입니다.' },
          { h: '3. 관계 개선 방향 (유료)', t: '연락·거리두기·대화 원칙 정리 — 재회 성공을 단정하지 않고, 나에게 건강한 선택 기준을 제시합니다.', locked: true }
        ]
      };
    }
    if (key === 'career') {
      return {
        ok: true, title: '직업운 — ' + dayTxt, isFree: false,
        sections: [
          { h: '1. 직업 적성 (무료)', t: '핵심 역량: ' + p.trait + '. 추천 직무 축: ' + p.career + '.' },
          { h: '2. 취업·이직·승진 포인트 (무료)', t: '강한 ' + dp.ko + ' 특성을 포트폴리오·성과 지표로 드러내고, 부족한 ' + wp.ko + ' 역량은 협업으로 보완할 때 평가가 좋아집니다.' },
          { h: '3. 타이밍 상세 (유료)', t: '세운 ' + saju.luckNow.seun.text + ' · 월운 ' + saju.luckNow.wolun.text + ' 기준 커리어 전환 체크리스트.', locked: true }
        ]
      };
    }
    if (key === 'compat') {
      var sajuB = extra && extra.sajuB;
      if (!sajuB || !sajuB.ok) {
        return { ok: true, title: '궁합 — 두 사람 만세력 비교', isFree: true, sections: [{ h: '안내', t: '궁합 탭에서 두 사람의 생년월일을 입력하고 [오행 궁합 비교하기]를 누르면 실제 두 원국이 비교됩니다.' }] };
      }
      var pB = EL_PROFILE[elKeyOf(sajuB)];
      var dwB = domWeak(sajuB);
      var complement = (dw.weak.key === dwB.dom.key || dwB.weak.key === dw.dom.key)
        ? '서로의 부족한 오행(' + wp.ko + '/' + (EL_PROFILE[dwB.weak.key]||pB).ko + ')을 직접 채워 주는 상보적 조화가 좋습니다.'
        : '각자 중심이 뚜렷하므로 역할과 대화 방식을 미리 합의하면 시너지가 커집니다.';
      return {
        ok: true, title: '궁합: ' + dayTxt + ' × ' + sajuB.pillars.day.text + '(' + sajuB.pillars.day.hanja + ')', isFree: false,
        sections: [
          { h: '1. 두 사람의 성향 (무료)', t: 'A(' + p.ko + '): ' + p.trait + ' / B(' + pB.ko + '): ' + pB.trait + '.' },
          { h: '2. 오행 조화 (무료)', t: complement },
          { h: '3. 갈등 요소 & 개선 방향 (유료)', t: 'A 주의: ' + p.conflict + ' / B 주의: ' + pB.conflict + '. 서로의 다름을 단정하지 않고 대화 주기를 맞추세요.', locked: true }
        ]
      };
    }
    if (key === 'free') {
      var df = (window.ReportsEngine && window.ReportsEngine.generateDailyFortune) ? window.ReportsEngine.generateDailyFortune(saju) : null;
      return {
        ok: true, title: '무료운세 (오늘의 종합·재물·연애·직업)', isFree: true,
        sections: [
          { h: '오늘의 종합운', t: df ? ('종합 ' + df.totalScore + '점 (오락용 지표) — 일간 ' + dayTxt + ' × 일운 ' + saju.luckNow.ilun.text + ' 흐름. ' + (df.advice || '')) : ('일간 ' + dayTxt + '과 오늘 일운 ' + saju.luckNow.ilun.text + '의 균형을 살피며 차분히 진행하세요.') },
          { h: '재물 · 연애 · 직업', t: df && df.subScores ? ('재물 ' + df.subScores.wealth + '점 · 연애 ' + df.subScores.love + '점 · 직업 ' + df.subScores.career + '점 — ' + p.wealth + ' / ' + p.love + '.') : (p.wealth + ' / ' + p.love + ' / ' + p.career) }
        ]
      };
    }
    if (key === 'daeun') {
      var list = (saju.daeun || []).map(function (du) {
        var tgDesc = (MDB && MDB.TEN_GODS_10 && MDB.TEN_GODS_10[du.pillar.stemGod]) ? ' — ' + MDB.TEN_GODS_10[du.pillar.stemGod] : ''; return du.ageFrom + '~' + du.ageTo + '세 ' + du.pillar.hanja + '(' + du.pillar.text + ' · ' + du.pillar.stemGod + ')' + (du.isCurrent ? ' ★현재 대운' : '') + tgDesc;
      }).join('\n');
      return {
        ok: true, title: '10년 대운 — ' + (saju.daeunMeta.forward ? '순행' : '역행') + ' (' + saju.daeunMeta.startAge + '세 시작)', isFree: false,
        sections: [
          { h: '대운별 흐름 (실제 계산 결과)', t: list || '대운 데이터가 없습니다.' },
          { h: '변화 포인트 (유료)', t: '각 10년 대운마다 강해지는 십성과 원국(' + relTxt + ') 충돌/조화 구간을 상세 풀이합니다.', locked: true }
        ]
      };
    }
    if (key === 'newyear') {
      var lines = [];
      for (var mi = 0; mi < 12; mi++) {
        var me = monthEnergy(mi);
        lines.push((mi + 1) + '월 (' + me.el.ko + '): ' + me.theme + ' — ' + me.el.trait);
      }
      return {
        ok: true, title: '2027 신년운세 (종합 + 1~12월 월별 흐름)', isFree: false,
        sections: [
          { h: '연간 종합운 (무료)', t: '일간 ' + dayTxt + ' · 세운 ' + saju.luckNow.seun.text + ' 기준, ' + p.ko + ' 중심 성향과 보완 ' + wp.ko + ' 균형을 맞추는 한 해입니다.' },
          { h: '1~12월 월별 흐름 (상세)', t: lines.join('\n'), locked: false }
        ]
      };
    }
    return { ok: false, sections: [] };
  }

  function mountUi() {
    var host = document.getElementById('ksd8-panel');
    if (!host || document.getElementById('ksd-deep-box')) return;
    var box = document.createElement('div');
    box.id = 'ksd-deep-box';
    box.style.cssText = 'margin-top:14px;padding-top:12px;border-top:1px solid rgba(232,213,163,.22);';

    var KEYS = ['lifetime','love','wealth','reunion','career','compat','free','daeun','newyear'];
    var activeKey = 'lifetime';

    function render() {
      var l = localStorage.getItem('ksd2_lang') || localStorage.getItem('ksd_lang') || 'en';
      var ui = UI_I18N[l] || UI_I18N.en;
      var saju = window.KSD_GET_CURRENT_SAJU ? window.KSD_GET_CURRENT_SAJU() : window.LAST_SAJU_RESULT;
      box.innerHTML = '';

      var title = document.createElement('div');
      title.textContent = ui.hdr;
      title.style.cssText = 'font-family:Hahmlet,serif;font-size:15px;font-weight:800;color:#F5C542;margin-bottom:8px;';
      box.appendChild(title);

      var strip = document.createElement('div');
      strip.style.cssText = 'display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none;';
      KEYS.forEach(function (k, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = ui.tabs[idx];
        var on = (k === activeKey);
        b.style.cssText = 'flex:0 0 auto;min-height:36px;padding:0 12px;border-radius:999px;font-size:12.5px;font-weight:700;white-space:nowrap;cursor:pointer;' +
          (on ? 'background:#F5C542;color:#070912;border:1px solid #F5C542;' : 'background:#070912;color:#F3E6C3;border:1px solid rgba(232,213,163,.3);');
        b.onclick = function () { activeKey = k; render(); };
        strip.appendChild(b);
      });
      box.appendChild(strip);

      var extra = window.LAST_COMPAT_RESULT || null;
      var data = generate(activeKey, saju, extra);
      var out = document.createElement('div');
      out.style.cssText = 'margin-top:8px;padding:12px;border-radius:12px;background:#070912;border:1px solid rgba(232,213,163,.22);color:#F3E6C3;font-size:12.5px;line-height:1.58;';
      if (!data.ok) {
        out.textContent = '생년월일을 입력하고 [사주 보러가기]를 눌러 주세요.';
      } else {
        var top = document.createElement('div');
        top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;';
        var tName = document.createElement('strong');
        tName.textContent = data.title;
        tName.style.color = '#F5C542';
        var badge = document.createElement('span');
        badge.textContent = data.isFree ? ui.free : ui.paid;
        badge.style.cssText = 'font-size:11px;padding:2px 8px;border-radius:999px;background:' + (data.isFree ? 'rgba(76,209,135,.18);color:#A7F3D0;' : 'rgba(245,197,66,.18);color:#FDE68A;');
        top.appendChild(tName);
        top.appendChild(badge);
        out.appendChild(top);

        data.sections.forEach(function (sec) {
          var s = document.createElement('div');
          s.style.cssText = 'margin-bottom:8px;padding:9px;border-radius:9px;background:' + (sec.locked ? 'rgba(245,197,66,.07);border:1px dashed rgba(245,197,66,.35);' : 'rgba(255,255,255,.03);');
          var sh = document.createElement('div');
          sh.textContent = sec.h;
          sh.style.cssText = 'font-weight:800;color:#E8D5A3;font-size:12px;margin-bottom:3px;';
          var st = document.createElement('div');
          st.textContent = sec.t + (sec.locked ? '\n\n' + ui.lock : '');
          st.style.whiteSpace = 'pre-line';
          s.appendChild(sh);
          s.appendChild(st);
          out.appendChild(s);
        });

        var disc = document.createElement('div');
        disc.textContent = ui.disc;
        disc.style.cssText = 'font-size:10.5px;color:#94A3B8;margin-top:6px;';
        out.appendChild(disc);

        var pdfBtn = document.createElement('button');
        pdfBtn.type = 'button';
        pdfBtn.textContent = (window.KSD_I18N_BODY && window.KSD_I18N_BODY.getUi().pdf) || 'PDF Print / Save';
        pdfBtn.style.cssText = 'width:100%;margin-top:8px;padding:9px;border-radius:10px;border:1px solid rgba(232,213,163,.4);background:rgba(245,197,66,.12);color:#F3E6C3;font-weight:700;font-size:12px;cursor:pointer;';
        pdfBtn.onclick = function () { if (window.print) window.print(); };
        out.appendChild(pdfBtn);

      }
      box.appendChild(out);
    }

    host.appendChild(box);
    render();
    document.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest('#ksd8-calc-btn, [data-lang], #sheet-lang button')) {
        setTimeout(render, 180);
      }
    });
  }

  window.KSD_DEEP_ANALYSIS = { version: '2.0.0', generate: generate, mountUi: mountUi };
  document.addEventListener('DOMContentLoaded', function () { setTimeout(mountUi, 200); });
  setTimeout(mountUi, 600);
})();
