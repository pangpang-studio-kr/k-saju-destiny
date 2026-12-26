window.KSD_TZ_NOTES = {"en": "Time zone & longitude adjustments are omitted. Calculations use your entered local birth time as-is.", "ko": "시간대 보정이 생략되며, 입력하신 출생 당시 현지 시각 기준으로 계산됩니다.", "ja": "タイムゾーン補正は省略され、入力された出生当時の現地時刻を基準に計算されます。", "zh-CN": "已省略时区校正，按您输入的出生当时当地时间直接计算。", "zh-TW": "已省略時區校正，按您輸入的出生當時當地時間直接計算。", "es": "Se omite el ajuste de zona horaria. Se calcula según la hora local de nacimiento ingresada.", "pt": "O ajuste de fuso horário é omitido. O cálculo usa a hora local de nascimento informada.", "fr": "L'ajustement de fuseau horaire est omis. Le calcul utilise l'heure locale de naissance saisie.", "de": "Die Zeitzonenkorrektur entfällt. Die Berechnung nutzt die eingegebene lokale Geburtszeit.", "th": "ไม่ปรับเขตเวลา ระบบคำนวณตามเวลาท้องถิ่นที่เกิดตามที่กรอกโดยตรง", "vi": "Bỏ qua hiệu chỉnh múi giờ. Kết quả tính theo giờ địa phương lúc sinh bạn nhập.", "id": "Penyesuaian zona waktu dilewati. Perhitungan memakai waktu lokal kelahiran yang dimasukkan."};
/* K-SAJU DESTINY — Clean Customer-Facing Birth Input Forms v1.0.0
 * - Hides all technical Manseryeok jargon (keeps ManseryeokEngine v2.0.0 + MYEONGRI_DB running internally!)
 * - Big accessible mobile layout: Title 24px, Label 18px, Input 18px / 56px tall, CTA 20px bold.
 * - Solar / Lunar toggle dynamically updates Birth Date label & shows Leap Month only when Lunar is active.
 * - Two full person forms on 궁합 (#view-compat): 나의 정보 + 상대방 정보.
 * - All 12 languages supported. Tarot stays completely independent (no birth date required).
 */
(function () {
  'use strict';
  window.KSD_EASY_MODE = window.KSD_EASY_MODE || 'daily';

  var FORM_I18N = {
    en: {
      myTitle:'My Saju Reading', compatTitle:'Couple Compatibility',
      me:'My Info', partner:'Partner Info',
      name:'Name or Nickname (Optional)', namePh:'e.g. Alex',
      gender:'Gender', male:'Male', female:'Female',
      cal:'Calendar', solar:'Solar', lunar:'Lunar', leap:'Leap Month',
      dobSolar:'Birth Date (Solar)', dobLunar:'Birth Date (Lunar)',
      tob:'Birth Time', unknown:'Birth time unknown',
      
      btnSaju:'View My Saju Reading', btnCompat:'Check Compatibility',
      sajuHead:'Your Personalized Reading', compatHead:'Your Compatibility Reading'
    },
    ko: {
      myTitle:'나의 사주 보기', compatTitle:'두 사람 궁합 보기',
      me:'나의 정보', partner:'상대방 정보',
      name:'이름 또는 닉네임 (선택)', namePh:'예: 홍길동',
      gender:'성별', male:'남성', female:'여성',
      cal:'양력 / 음력', solar:'양력', lunar:'음력', leap:'윤달 여부',
      dobSolar:'생년월일 (양력)', dobLunar:'음력 생년월일',
      tob:'출생시간', unknown:'출생시간 모름',
      
      btnSaju:'사주 보러가기', btnCompat:'궁합 보러가기',
      sajuHead:'나만의 쉬운 사주 분석', compatHead:'두 사람의 궁합 분석 결과'
    },
    ja: {
      myTitle:'私の四柱推命', compatTitle:'ふたりの相性診断',
      me:'あなたの情報', partner:'お相手の情報',
      name:'お名前・ニックネーム（任意）', namePh:'例：山田太郎',
      gender:'性別', male:'男性', female:'女性',
      cal:'暦', solar:'太陽暦', lunar:'太陰暦', leap:'閏月',
      dobSolar:'生年月日（太陽暦）', dobLunar:'生年月日（太陰暦）',
      tob:'出生時刻', unknown:'出生時刻が不明',
      
      btnSaju:'鑑定結果を見る', btnCompat:'相性を見る',
      sajuHead:'あなたのパーソナル鑑定', compatHead:'ふたりの相性結果'
    },
    'zh-CN': {
      myTitle:'查看我的八字', compatTitle:'双人合盘',
      me:'我的信息', partner:'对方信息',
      name:'姓名或昵称（选填）', namePh:'例：王小明',
      gender:'性别', male:'男', female:'女',
      cal:'历法', solar:'公历', lunar:'农历', leap:'闰月',
      dobSolar:'出生日期（公历）', dobLunar:'农历出生日期',
      tob:'出生时间', unknown:'出生时间不详',
      
      btnSaju:'查看八字分析', btnCompat:'查看合盘结果',
      sajuHead:'专属八字分析', compatHead:'双人合盘分析'
    },
    'zh-TW': {
      myTitle:'查看我的八字', compatTitle:'雙人合盤',
      me:'我的資訊', partner:'對方資訊',
      name:'姓名或暱稱（選填）', namePh:'例：王小明',
      gender:'性別', male:'男', female:'女',
      cal:'曆法', solar:'陽曆', lunar:'農曆', leap:'閏月',
      dobSolar:'出生日期（陽曆）', dobLunar:'農曆出生日期',
      tob:'出生時間', unknown:'出生時間不詳',
      
      btnSaju:'查看八字分析', btnCompat:'查看合盤結果',
      sajuHead:'專屬八字分析', compatHead:'雙人合盤分析'
    },
    es: {
      myTitle:'Mi Lectura Saju', compatTitle:'Compatibilidad de Pareja',
      me:'Mis Datos', partner:'Datos de la Pareja',
      name:'Nombre o apodo (opcional)', namePh:'ej. Alex',
      gender:'Género', male:'Hombre', female:'Mujer',
      cal:'Calendario', solar:'Solar', lunar:'Lunar', leap:'Mes bisiesto',
      dobSolar:'Fecha de nacimiento (solar)', dobLunar:'Fecha de nacimiento (lunar)',
      tob:'Hora de nacimiento', unknown:'Hora desconocida',
      
      btnSaju:'Ver mi lectura Saju', btnCompat:'Ver compatibilidad',
      sajuHead:'Tu análisis personalizado', compatHead:'Resultado de compatibilidad'
    },
    pt: {
      myTitle:'Minha Leitura Saju', compatTitle:'Compatibilidade do Casal',
      me:'Meus Dados', partner:'Dados do Parceiro',
      name:'Nome ou apelido (opcional)', namePh:'ex. Alex',
      gender:'Gênero', male:'Masculino', female:'Feminino',
      cal:'Calendário', solar:'Solar', lunar:'Lunar', leap:'Mês bissexto',
      dobSolar:'Data de nascimento (solar)', dobLunar:'Data de nascimento (lunar)',
      tob:'Hora de nascimento', unknown:'Hora desconhecida',
      
      btnSaju:'Ver minha leitura Saju', btnCompat:'Ver compatibilidade',
      sajuHead:'Sua análise personalizada', compatHead:'Resultado de compatibilidade'
    },
    fr: {
      myTitle:'Ma Lecture Saju', compatTitle:'Compatibilité de Couple',
      me:'Mes Infos', partner:'Infos du Partenaire',
      name:'Nom ou pseudo (optionnel)', namePh:'ex. Alex',
      gender:'Genre', male:'Homme', female:'Femme',
      cal:'Calendrier', solar:'Solaire', lunar:'Lunaire', leap:'Mois intercalaire',
      dobSolar:'Date de naissance (solaire)', dobLunar:'Date de naissance (lunaire)',
      tob:'Heure de naissance', unknown:'Heure inconnue',
      
      btnSaju:'Voir ma lecture Saju', btnCompat:'Voir la compatibilité',
      sajuHead:'Votre analyse personnalisée', compatHead:'Résultat de compatibilité'
    },
    de: {
      myTitle:'Meine Saju-Deutung', compatTitle:'Partner-Kompatibilität',
      me:'Meine Daten', partner:'Daten der Partnerperson',
      name:'Name oder Spitzname (optional)', namePh:'z.B. Alex',
      gender:'Geschlecht', male:'Männlich', female:'Weiblich',
      cal:'Kalender', solar:'Solar', lunar:'Lunar', leap:'Schaltmonat',
      dobSolar:'Geburtsdatum (Solar)', dobLunar:'Geburtsdatum (Lunar)',
      tob:'Geburtszeit', unknown:'Geburtszeit unbekannt',
      
      btnSaju:'Saju ansehen', btnCompat:'Kompatibilität prüfen',
      sajuHead:'Deine persönliche Analyse', compatHead:'Kompatibilitäts-Ergebnis'
    },
    th: {
      myTitle:'ดูดวงซาจูของฉัน', compatTitle:'ดูดวงสมพงศ์คู่รัก',
      me:'ข้อมูลของฉัน', partner:'ข้อมูลอีกฝ่าย',
      name:'ชื่อหรือชื่อเล่น (ไม่บังคับ)', namePh:'เช่น สมชาย',
      gender:'เพศ', male:'ชาย', female:'หญิง',
      cal:'ปฏิทิน', solar:'สุริยคติ', lunar:'จันทรคติ', leap:'อธิกมาส',
      dobSolar:'วันเกิด (สุริยคติ)', dobLunar:'วันเกิด (จันทรคติ)',
      tob:'เวลาเกิด', unknown:'ไม่ทราบเวลาเกิด',
      
      btnSaju:'ดูดวงซาจู', btnCompat:'ดูดวงสมพงศ์',
      sajuHead:'ผลวิเคราะห์ซาจูของคุณ', compatHead:'ผลวิเคราะห์ดวงสมพงศ์'
    },
    vi: {
      myTitle:'Xem Tứ Trụ Của Tôi', compatTitle:'Xem Hợp Đôi',
      me:'Thông tin của tôi', partner:'Thông tin người ấy',
      name:'Tên hoặc biệt danh (tùy chọn)', namePh:'VD: Minh',
      gender:'Giới tính', male:'Nam', female:'Nữ',
      cal:'Lịch', solar:'Dương lịch', lunar:'Âm lịch', leap:'Tháng nhuận',
      dobSolar:'Ngày sinh (Dương lịch)', dobLunar:'Ngày sinh (Âm lịch)',
      tob:'Giờ sinh', unknown:'Không rõ giờ sinh',
      
      btnSaju:'Xem Tứ Trụ', btnCompat:'Xem Hợp Đôi',
      sajuHead:'Phân tích cá nhân của bạn', compatHead:'Kết quả hợp đôi'
    },
    id: {
      myTitle:'Bacaan Saju Saya', compatTitle:'Kecocokan Pasangan',
      me:'Data Saya', partner:'Data Pasangan',
      name:'Nama atau panggilan (opsional)', namePh:'cth. Budi',
      gender:'Jenis kelamin', male:'Laki-laki', female:'Perempuan',
      cal:'Kalender', solar:'Masehi', lunar:'Imlek', leap:'Bulan kabisat',
      dobSolar:'Tanggal lahir (Masehi)', dobLunar:'Tanggal lahir (Imlek)',
      tob:'Jam lahir', unknown:'Jam lahir tidak diketahui',
      
      btnSaju:'Lihat Bacaan Saju', btnCompat:'Cek Kecocokan',
      sajuHead:'Analisis pribadi Anda', compatHead:'Hasil kecocokan'
    }
  };

  function lang() { return localStorage.getItem('ksd2_lang') || localStorage.getItem('ksd_lang') || 'en'; }
  function t() { return FORM_I18N[lang()] || FORM_I18N.en; }


  function buildPersonBlock(prefix, heading, defaultDate, defaultTime, defaultGender) {
    var u = t();
    var wrap = document.createElement('div');
    wrap.className = 'ksd-ef-card';
    wrap.innerHTML =
      (heading ? '<div class="ksd-ef-sub">' + heading + '</div>' : '') +
      '<div class="ksd-ef-row"><label class="ksd-ef-lbl">' + u.name + '</label>' +
      '<input id="' + prefix + '-name" class="ksd-ef-in" type="text" placeholder="' + u.namePh + '"></div>' +

      '<div class="ksd-ef-row"><label class="ksd-ef-lbl">' + u.gender + '</label>' +
      '<div class="ksd-ef-seg">' +
        '<button type="button" class="ksd-ef-segbtn' + (defaultGender==='M'?' on':'') + '" data-p="' + prefix + '" data-g="M">' + u.male + '</button>' +
        '<button type="button" class="ksd-ef-segbtn' + (defaultGender==='F'?' on':'') + '" data-p="' + prefix + '" data-g="F">' + u.female + '</button>' +
      '</div></div>' +
      '<div class="ksd-ef-row"><label id="' + prefix + '-dob-lbl" class="ksd-ef-lbl">' + u.dobSolar + '</label>' +
      '<input id="' + prefix + '-date" class="ksd-ef-in" type="date" value="' + defaultDate + '" min="1900-01-01" max="2100-12-31"></div>' +

      '<div class="ksd-ef-row"><label class="ksd-ef-lbl">' + u.tob + '</label>' +
      '<input id="' + prefix + '-time" class="ksd-ef-in" type="time" value="' + defaultTime + '"></div>' +

      '<div class="ksd-ef-row">' +
        '<label class="ksd-ef-chk"><input id="' + prefix + '-unk" type="checkbox"> <span>' + u.unknown + '</span></label>' +
      '</div>' +

      '<div class="ksd-ef-tz-note" style="font-size:12px;color:#9CA3AF;line-height:1.45;margin:-2px 0 12px">' + (window.KSD_TZ_NOTES && (window.KSD_TZ_NOTES[lang()] || window.KSD_TZ_NOTES.en)) + '</div>';

    var state = { gender: defaultGender, cal: 'solar' };
    wrap.dataset.gender = state.gender;
    wrap.dataset.cal = 'solar';

    wrap.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest('button[data-p="' + prefix + '"]');
      if (!b) return;
      if (b.dataset.g) {
        state.gender = b.dataset.g;
        wrap.dataset.gender = state.gender;
        wrap.querySelectorAll('button[data-g]').forEach(function (x) { x.classList.toggle('on', x.dataset.g === state.gender); });
      }
    });

    wrap.readPayload = function () {
      var dVal = (wrap.querySelector('#' + prefix + '-date').value || defaultDate).split('-');
      var tVal = (wrap.querySelector('#' + prefix + '-time').value || defaultTime).split(':');
      return {
        name: wrap.querySelector('#' + prefix + '-name').value.trim(),
        gender: wrap.dataset.gender || defaultGender,
        calendarType: 'solar',
        isLeapMonth: false,
        year: dVal[0], month: dVal[1], day: dVal[2],
        hour: tVal[0], minute: tVal[1],
        unknownTime: !!wrap.querySelector('#' + prefix + '-unk').checked,
        cityId: 'none',
        useSolarTime: false,
        jasiRule: 'midnight'
      };
    };
    return wrap;
  }


  function dailyHash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h >>> 0);
  }

  function generateDailyFortune(res, todayStr) {
    var l = lang();
    var pKey = (res && res.pillars && res.pillars.day && res.pillars.day.label) ? res.pillars.day.label : 'DAY';
    var seed = dailyHash(pKey + '|' + todayStr);
    var score = 68 + (seed % 28); // 68~95
    var colorsKo = ['샴페인 골드', '딥 네이비', '아이보리', '에메랄드 그린', '로즈 버건디', '웜 베이지', '스카이 블루', '펄 화이트'];
    var colorsEn = ['Champagne Gold', 'Deep Navy', 'Ivory', 'Emerald Green', 'Rose Burgundy', 'Warm Beige', 'Sky Blue', 'Pearl White'];
    var color = (l === 'ko' ? colorsKo : colorsEn)[(seed >> 3) % colorsKo.length];
    var luckyNum = ((seed >> 5) % 9) + 1;
    var luckyNum2 = (((seed >> 8) % 9) + 1);
    if (luckyNum2 === luckyNum) luckyNum2 = (luckyNum % 9) + 1;

    var moodKo = score >= 88 ? '맑고 가벼운 순풍이 부는 하루' : (score >= 78 ? '차분하게 실속을 챙기기 좋은 하루' : '속도를 늦추고 내실을 다지면 좋은 하루');
    if (l === 'ko') {
      return {
        title: '오늘의 무료운세 · ' + todayStr,
        disclaimer: '※ 운세 점수와 행운 숫자는 즐거움과 참고를 위한 오락용 해석입니다.',
        sections: [
          { h: '1. 오늘 날짜', t: todayStr + ' 기준, 당신만의 하루 흐름을 쉽고 편안하게 정리했습니다. 같은 날 다시 열어 보셔도 동일한 결과가 유지되며, 날짜가 바뀌면 새로운 흐름으로 자동 갱신됩니다.' },
          { h: '2. 오늘의 종합운 (' + score + '점 / 100점)', t: '오늘은 ' + moodKo + '입니다. 거창한 승부수를 던지기보다 눈앞의 작은 약속과 정리할 일을 하나씩 매듭지을 때 마음이 훨씬 가벼워지고 결과도 매끄럽게 이어집니다. 오전에는 중요한 판단이나 연락을 먼저 마치고, 오후에는 여유를 두고 흐름을 점검해 보세요. 주변의 말에 흔들리기보다 내가 편안하게 지속할 수 있는 속도를 지키면 하루 만족도가 크게 올라갑니다.' },
          { h: '3. 오늘의 재물운', t: '큰 지출을 서두르기보다 꼭 필요한 곳과 나중에 사도 되는 것을 한 번 더 구분하면 돈이 잘 지켜지는 날입니다. 예상치 못한 소소한 이익이나 할인, 정리 과정에서 아낄 수 있는 부분이 보이기 쉽습니다. 충동적인 결제만 한 번 숨 고르고 결정하셔도 충분히 만족스러운 하루가 됩니다.' },
          { h: '4. 오늘의 직장·사업운', t: '새로운 일을 무리하게 벌이기보다 진행 중인 일의 완성도를 높이고, 상대와 오해가 없도록 핵심만 짧고 분명하게 전달하는 것이 유리합니다. 작은 확인 한 번이 실수를 크게 줄여 주며, 꼼꼼한 태도가 주변의 신뢰로 자연스럽게 이어집니다. 중요한 문서나 일정은 저녁 전에 가볍게 재확인해 두세요.' },
          { h: '5. 오늘의 연애운', t: '화려한 이벤트보다 따뜻한 한마디와 짧은 안부가 마음을 훨씬 가깝게 만드는 날입니다. 연인이나 가까운 사람이 있다면 상대의 말을 끝까지 들어 주는 태도가 좋은 반응을 부릅니다. 새로운 인연을 기다리는 분이라면 무리하게 꾸미기보다 편안한 미소와 자연스러운 대화가 매력을 돋보이게 합니다.' },
          { h: '6. 오늘의 대인관계', t: '서로를 존중하는 거리감을 유지할 때 대화가 부드럽게 풀립니다. 누군가의 감정을 대신 짊어지려 하기보다 담백하게 응원해 주는 편이 오래가는 관계에 도움이 됩니다. 오랜만에 떠오른 지인에게 가벼운 안부 인사를 건네면 기분 좋은 소식이 돌아올 수 있습니다.' },
          { h: '7. 오늘의 건강 관련 생활 조언', t: '피로가 쌓이기 쉬운 시간에는 잠시 자리에서 일어나 목과 어깨를 천천히 풀어 주고, 따뜻한 물을 자주 마셔 보세요. 늦은 밤까지 화면을 오래 보기보다 잠들기 전 짧은 휴식을 챙기면 다음 날 컨디션이 훨씬 산뜻해집니다.' },
          { h: '8. 오늘의 행운 색상', t: color + ' 계열의 작은 소품이나 옷차림이 기분 전환에 좋은 포인트를 더해 줍니다.' },
          { h: '9. 오늘의 행운 숫자', t: luckyNum + ', ' + luckyNum2 + ' (선택이 고민될 때 가볍게 참고해 보세요.)' },
          { h: '10. 오늘 조심해야 할 행동', t: '조급한 마음에 결정을 서두르거나, 확인되지 않은 이야기에 감정이 먼저 앞서는 행동은 잠시 피하는 것이 좋습니다. 큰 약속이나 결제는 하루만 더 생각하고 결정해도 늦지 않습니다.' },
          { h: '11. 오늘의 한마디', t: '완벽하게 해내려 애쓰기보다, 오늘 나에게 편안한 한 걸음을 선택하세요. 그 작은 여유가 결국 가장 좋은 흐름을 데려옵니다.' }
        ]
      };
    }
    return {
      title: 'Daily Free Fortune · ' + todayStr,
      disclaimer: '※ Fortune scores and lucky numbers are for entertainment and reflection only.',
      sections: [
        { h: '1. Date', t: todayStr + ' — deterministic daily reading (same result today, refreshed automatically tomorrow).' },
        { h: '2. Overall Fortune (' + score + ' / 100)', t: 'Today favors steady focus, clear priorities, and wrapping up open small tasks. Move important conversations to the morning and protect a calm afternoon pace.' },
        { h: '3. Wealth', t: 'Pause before impulse purchases. Reviewing small recurring expenses pays off better than chasing risky shortcuts today.' },
        { h: '4. Work & Business', t: 'Clarity and follow-through earn trust. Double-check key details before sending final messages or commitments.' },
        { h: '5. Love', t: 'Simple warmth beats grand gestures today. Honest listening brings people noticeably closer.' },
        { h: '6. Relationships', t: 'Respectful boundaries keep conversations light and productive. A brief check-in message can brighten your day.' },
        { h: '7. Wellness Tip', t: 'Hydrate regularly, stretch your neck and shoulders during breaks, and give your eyes rest before sleep.' },
        { h: '8. Lucky Color', t: color },
        { h: '9. Lucky Numbers', t: luckyNum + ', ' + luckyNum2 },
        { h: '10. Watch Out For', t: 'Avoid rushing decisions or reacting quickly to unverified rumors.' },
        { h: '11. Daily Note', t: 'Choose one steady, comfortable step today—consistency opens the best path forward.' }
      ]
    };
  }
  window.generateDailyFortune = generateDailyFortune;

  function renderEasyFortune() {
    var vf = document.getElementById('view-fortune');
    if (!vf) return;
    var old = document.getElementById('ksd-easy-fortune');
    if (old) old.remove();

    var u = t();
    var box = document.createElement('div');
    box.id = 'ksd-easy-fortune';
    var h = document.createElement('h2');
    h.className = 'ksd-ef-title';
    h.textContent = u.myTitle;
    box.appendChild(h);

    var p1 = buildPersonBlock('ef1', '', '1990-05-15', '14:30', 'M');
    box.appendChild(p1);

    var cta = document.createElement('button');
    cta.type = 'button';
    cta.id = 'ef-saju-cta';
    cta.className = 'ksd-ef-cta';
    cta.textContent = u.btnSaju;
    setTimeout(function(){ if (typeof window.KSD_MOUNT_SAJU_AD === 'function') window.KSD_MOUNT_SAJU_AD(); }, 50);
    box.appendChild(cta);

    var out = document.createElement('div');
    out.id = 'ef-saju-out';
    out.style.display = 'none';
    out.className = 'ksd-ef-out';
    box.appendChild(out);

    cta.onclick = function () {
      var ME = window.ManseryeokEngine;
      if (!ME) return;
      var payload = p1.readPayload();
      window.KSD_BIRTH_INFO = payload;
      try { localStorage.setItem('ksd_birth_info', JSON.stringify(payload)); } catch (e) {}
      var res = ME.calculate(payload);
      out.style.display = 'block';
      if (!res || !res.ok) {
        out.innerHTML = '<div style="color:#FCA5A5;font-size:15px;font-weight:700">' + ((res && res.error) || '입력값을 확인해 주세요.') + '</div>';
        return;
      }
      window.LAST_SAJU_RESULT = res;
      var mode = window.KSD_EASY_MODE || 'daily';
      var todayStr = new Date().toISOString().slice(0, 10);
      var html = '';
      if (mode === 'daily') {
        var df = generateDailyFortune(res, todayStr);
        html = '<div class="ksd-ef-out-h">' + df.title + '</div>';
        df.sections.forEach(function (s) {
          html += '<div class="ksd-ef-sec"><div class="ksd-ef-sech">' + s.h + '</div><div class="ksd-ef-sect">' + s.t + '</div></div>';
        });
        html += '<div style="margin-top:12px;font-size:13px;color:#CBD5E1;opacity:.85">' + df.disclaimer + '</div>';
      } else {
        var DA = window.KSD_DEEP_ANALYSIS;
        var prod = (mode === 'basic') ? 'basic' : mode;
        var body = DA ? DA.generate(prod, res, null) : null;
        html = '<div class="ksd-ef-out-h">' + u.sajuHead + '</div>';
        if (body && body.sections && body.sections.length) {
          body.sections.forEach(function (s) {
            html += '<div class="ksd-ef-sec"><div class="ksd-ef-sech">' + s.h + '</div><div class="ksd-ef-sect">' + s.t + '</div></div>';
          });
        }
      }
      out.innerHTML = html;
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    vf.insertBefore(box, vf.firstChild);
  }

  function renderEasyCompat() {
    var vc = document.getElementById('view-compat');
    if (!vc) return;
    var old = document.getElementById('ksd-easy-compat');
    if (old) old.remove();

    var u = t();
    var box = document.createElement('div');
    box.id = 'ksd-easy-compat';
    var h = document.createElement('h2');
    h.className = 'ksd-ef-title';
    h.textContent = u.compatTitle;
    box.appendChild(h);

    var pA = buildPersonBlock('efA', u.me, '1992-05-15', '14:30', 'M');
    var pB = buildPersonBlock('efB', u.partner, '1994-09-20', '09:00', 'F');
    box.appendChild(pA);
    box.appendChild(pB);

    var cta = document.createElement('button');
    cta.type = 'button';
    cta.id = 'ef-compat-cta';
    cta.className = 'ksd-ef-cta';
    cta.textContent = u.btnCompat;
    box.appendChild(cta);

    var out = document.createElement('div');
    out.id = 'ef-compat-out';
    out.style.display = 'none';
    out.className = 'ksd-ef-out';
    box.appendChild(out);

    cta.onclick = function () {
      var ME = window.ManseryeokEngine;
      if (!ME) return;
      var sA = ME.calculate(pA.readPayload());
      var sB = ME.calculate(pB.readPayload());
      out.style.display = 'block';
      if (!sA.ok || !sB.ok) {
        out.innerHTML = '<div style="color:#FCA5A5;font-size:15px;font-weight:700">' + (!sA.ok ? sA.error : sB.error) + '</div>';
        return;
      }
      window.LAST_COMPAT_RESULT = { sajuA: sA, sajuB: sB };
      var m = (window.MatchTarotEngine && window.MatchTarotEngine.calculateMatch)
        ? window.MatchTarotEngine.calculateMatch(sA, sB, 'couple') : null;
      var DA = window.KSD_DEEP_ANALYSIS;
      var body = DA ? DA.generate('compat', sA, { sajuB: sB }) : null;
      var html = '<div class="ksd-ef-out-h">' + u.compatHead + (m && m.ok ? (' · ' + m.totalScore + '점') : '') + '</div>';
      if (body && body.sections) {
        body.sections.forEach(function (s) {
          html += '<div class="ksd-ef-sec"><div class="ksd-ef-sech">' + s.h + '</div><div class="ksd-ef-sect">' + s.t + '</div></div>';
        });
      }
      out.innerHTML = html;
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    vc.insertBefore(box, vc.firstChild);
  }


  function renderIndependentTarotHeader() {
    var vt = document.getElementById('view-tarot');
    if (!vt) return;
    var old = document.getElementById('ksd-tl-intro');
    if (old) old.remove();
    var l = lang();
    var isKo = l === 'ko';
    var intro = document.createElement('div');
    intro.id = 'ksd-tl-intro';
    var topics = isKo
      ? ['종합운','연애','재회','재물','직업','사업','인간관계','기타']
      : ['General','Love','Reunion','Wealth','Career','Business','Relations','Other'];
    var examples = isKo
      ? [
          '헤어진 연인과 다시 만날 수 있을까요?',
          '올해 새로운 인연을 만날 수 있을까요?',
          '지금 하는 사업을 계속해도 좋을까요?',
          '직장을 옮기는 것이 좋을까요?'
        ]
      : [
          'Will I reconnect with my ex?',
          'Will I meet someone new this year?',
          'Should I continue my current business?',
          'Should I change jobs?'
        ];
    intro.innerHTML =
      '<div class="ksd-tl-hero">' +
        '<img src="./char-09-darkmoon.webp" alt="Dark Moon Oracle">' +
        '<div>' +
          '<div class="ksd-tl-hero-t">' + (isKo ? '무엇이 궁금하신가요?' : 'What is on your mind?') + '</div>' +
          '<div class="ksd-tl-hero-s">' + (isKo ? '흑월 점술사 · 생년월일 없이 바로 질문하고 카드를 뽑아 보세요.' : 'Dark Moon Seer · No birth date needed. Ask and draw now.') + '</div>' +
        '</div>' +
      '</div>' +
      '<div style="font-size:16px;font-weight:700;color:#F3E6C3;margin:8px 0 6px">' + (isKo ? '고민 유형 선택' : 'Choose your topic') + '</div>' +
      '<div class="ksd-tl-topics">' + topics.map(function(tp, i){ return '<button type="button" class="ksd-tl-chip' + (i===0?' on':'') + '" data-tt="' + tp + '">' + tp + '</button>'; }).join('') + '</div>' +
      '<div style="font-size:16px;font-weight:700;color:#F3E6C3;margin:10px 0 6px">' + (isKo ? '질문 입력 (선택사항)' : 'Your question (optional)') + '</div>' +
      '<textarea id="ksd-tl-q" class="ksd-tl-q" rows="3" style="min-height:86px;resize:none;font-size:17px;line-height:1.45" placeholder="' + (isKo ? '마음속 고민을 편하게 적어 보세요.' : 'Write your question freely.') + '"></textarea>' +
      '<div style="display:flex;flex-direction:column;gap:6px;margin-bottom:14px">' +
        examples.map(function(ex){ return '<button type="button" class="ksd-tl-ex" style="text-align:left;padding:10px 12px;border-radius:12px;border:1px solid rgba(232,213,163,.24);background:rgba(14,18,34,.8);color:#E8D5A3;font-size:14.5px;cursor:pointer">“' + ex + '”</button>'; }).join('') +
      '</div>';

    window.KSD_TAROT_TOPIC = window.KSD_TAROT_TOPIC || topics[0];
    intro.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest('.ksd-tl-chip');
      if (b) {
        intro.querySelectorAll('.ksd-tl-chip').forEach(function (x) { x.classList.toggle('on', x === b); });
        window.KSD_TAROT_TOPIC = b.dataset.tt;
        return;
      }
      var exb = ev.target && ev.target.closest('.ksd-tl-ex');
      if (exb) {
        var ta = intro.querySelector('#ksd-tl-q');
        var q = exb.textContent.replace(/^[“"]|[”"]$/g, '');
        if (ta) { ta.value = q; window.KSD_TAROT_QUESTION = q; }
      }
    });
    var taEl = intro.querySelector('#ksd-tl-q');
    if (taEl) {
      taEl.addEventListener('input', function () { window.KSD_TAROT_QUESTION = taEl.value.trim(); });
    }
    var panel = document.getElementById('ksd-t78-panel');
    if (panel) vt.insertBefore(intro, panel);
    else vt.appendChild(intro);
  }

  function init() {
    renderEasyFortune();
    renderEasyCompat();
    renderIndependentTarotHeader();
  }

  document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 220); });
  document.addEventListener('click', function (ev) {
    if (ev.target && ev.target.closest('[data-lang], #sheet-lang button')) {
      setTimeout(init, 140);
    }
  });
  setTimeout(init, 600);
})();
