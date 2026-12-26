/* K-SAJU DESTINY — Complete 12-Language UI, Rails, Products & Footer Dictionary v2.0.0
 * Covers ALL 12 languages: en, ko, ja, zh-CN, zh-TW, es, pt, fr, de, th, vi, id
 */
(function (global) {
  'use strict';

  var FULL_I18N = {
    en: {
      recTitle:'Recommended Saju', recSub:'Curated',
      chips:['All','Comprehensive','Love','Match','Reunion','Wealth','Career','Business','Year','Tarot','Free'],
      strings:{
        'Recommended Saju':'Recommended Saju','Curated':'Curated',
        'Lifetime Chart':'Lifetime Chart','4 Pillars & Elements':'4 Pillars & Elements',
        '2027 Outlook':'2027 Outlook','Yearly Direction':'Yearly Direction',
        'Couple Match':'Couple Match','Two-Chart Harmony':'Two-Chart Harmony',
        'Daily Fortune':'Daily Fortune','Daily':'Daily',
        'Today Energy':'Today Energy','Day Pillar Focus':'Day Pillar Focus',
        'Tarot Reflection':'Tarot Reflection','Card Symbolism':'Card Symbolism',
        'Love, Reunion & Match':'Love, Reunion & Match','Relations':'Relations',
        'Love & Marriage':'Love & Marriage','Relationship Rhythm':'Relationship Rhythm',
        'Reunion Ties':'Reunion Ties','Timing & Reflection':'Timing & Reflection',
        'Wealth & Success':'Wealth & Success','Money Habits':'Money Habits',
        'Career & Business':'Career & Business','Best Environments':'Best Environments',
        'All':'All','Start Reading':'Start Reading','Preview':'Preview',
        'AD · Placeholder':'AD · Placeholder',
        'For entertainment and self-reflection only.':'For entertainment and self-reflection only.'
      },
      greetings:{
        oracle:'Welcome. Four pillars reveal the rhythm of your path.',
        moonlight:'Under soft moonlight, let us read the flow of your heart.',
        dragon:'Golden fortune favors those who prepare with clarity.',
        gumiho:'Speak calmly. I will listen to every unspoken feeling.',
        tiger:'Stand tall. Let us find the role built for your strength.',
        redthread:'Every bond carries a thread. Let us trace yours gently.',
        starlight:'May the stars brighten your daily steps today.',
        azure:'Look ten years ahead and move with calm wisdom.',
        darkmoon:'Pause, breathe, and choose the card calling your intuition.',
        phoenix:'A new year awaits. Rise gently into your next chapter.'
      }
    },
    ko: {
      recTitle:'추천 사주 콘텐츠', recSub:'큐레이션',
      chips:['전체','종합','연애','궁합','재회','재물','직업','사업','신년','타로','무료'],
      strings:{
        'Recommended Saju':'추천 사주 콘텐츠','Curated':'큐레이션',
        'Lifetime Chart':'평생 종합사주','4 Pillars & Elements':'사주팔자 · 오행',
        '2027 Outlook':'2027 신년운세','Yearly Direction':'올해의 흐름',
        'Couple Match':'커플 궁합','Two-Chart Harmony':'두 사람의 조화',
        'Daily Fortune':'오늘의 운세','Daily':'매일',
        'Today Energy':'오늘의 기운','Day Pillar Focus':'일진 포인트',
        'Tarot Reflection':'타로 상담','Card Symbolism':'마음 점검 카드',
        'Love, Reunion & Match':'연애 · 재회 · 궁합','Relations':'인연',
        'Love & Marriage':'연애와 결혼','Relationship Rhythm':'인연 패턴',
        'Reunion Ties':'재회와 인연','Timing & Reflection':'관계 흐름',
        'Wealth & Success':'재물과 성공','Money Habits':'재물 성향',
        'Career & Business':'직장과 사업','Best Environments':'잘 맞는 일',
        'All':'전체','Start Reading':'사주 보기','Preview':'미리보기',
        'AD · Placeholder':'AD · 광고 영역',
        'For entertainment and self-reflection only.':'오락 및 자기 성찰용 콘텐츠입니다.'
      },
      greetings:{
        oracle:'어서 오세요. 네 개의 기둥이 당신의 흐름을 비춰 줍니다.',
        moonlight:'은은한 달빛 아래, 당신의 마음과 인연을 함께 읽어 볼게요.',
        dragon:'준비된 흐름 위에 황금빛 재물의 문이 열립니다.',
        gumiho:'천천히 말씀하세요. 말하지 못한 마음까지 차분히 들을게요.',
        tiger:'당신의 기운이 가장 빛나는 자리와 역할을 함께 찾아보죠.',
        redthread:'모든 인연엔 고운 실이 이어져 있습니다. 천천히 살펴볼까요?',
        starlight:'오늘 하루를 밝힐 별빛 운세를 전해 드릴게요.',
        azure:'앞으로 10년의 큰 흐름을 맑고 고요하게 살펴보시죠.',
        darkmoon:'마음을 가라앉히고, 직관이 이끄는 카드를 한 장 골라 보세요.',
        phoenix:'새로운 해의 기운이 다가옵니다. 다음 장을 힘차게 열어 보세요.'
      }
    },
    ja: {
      recTitle:'おすすめ四柱推命', recSub:'厳選',
      chips:['すべて','総合','恋愛','相性','復縁','金運','仕事','事業','年運','タロット','無料'],
      strings:{
        'Recommended Saju':'おすすめ四柱推命','Curated':'厳選',
        'Lifetime Chart':'生涯総合鑑定','4 Pillars & Elements':'四柱推命・五行',
        '2027 Outlook':'2027年 新年運勢','Yearly Direction':'今年の流れ',
        'Couple Match':'カップル相性','Two-Chart Harmony':'二人の調和',
        'Daily Fortune':'今日の運勢','Daily':'毎日',
        'Today Energy':'今日の気운'.replace('気운','気運'),'Day Pillar Focus':'日柱ポイント',
        'Tarot Reflection':'タロット鑑定','Card Symbolism':'心のメッセージ',
        'Love, Reunion & Match':'恋愛・復縁・相性','Relations':'ご縁',
        'Love & Marriage':'恋愛と結婚','Relationship Rhythm':'ご縁の傾向',
        'Reunion Ties':'復縁とご縁','Timing & Reflection':'関係の流れ',
        'Wealth & Success':'金運と成功','Money Habits':'財運の傾向',
        'Career & Business':'仕事と事業','Best Environments':'向いている環境',
        'All':'すべて','Start Reading':'鑑定を見る','Preview':'プレビュー',
        'AD · Placeholder':'AD · 広告枠',
        'For entertainment and self-reflection only.':'エンターテインメント・自己理解のためのコンテンツです。'
      },
      greetings:{
        oracle:'ようこそ。四つの柱があなたの流れを照らします。',
        moonlight:'柔らかな月光の下で、ご縁と心の流れを読み解きましょう。',
        dragon:'確かな準備の先に、黄金の金運が開けます。',
        gumiho:'落ち着いてお話しください。心の奥の声に耳を傾けます。',
        tiger:'あなたの強みが最も輝く道を一緒に見つけましょう。',
        redthread:'すべてのご縁は赤い糸で結ばれています。優しく辿りましょう。',
        starlight:'今日一日を照らす星明かりの運勢をお届けします。',
        azure:'これからの十年の大きな流れを静かに見通しましょう。',
        darkmoon:'深呼吸して、直感が呼ぶカードを一枚選んでください。',
        phoenix:'新しい年の気が満ちています。次の章へ羽ばたきましょう。'
      }
    },
    'zh-CN': {
      recTitle:'精选八字内容', recSub:'策展',
      chips:['全部','综合','恋爱','配对','复合','财运','事业','创业','年运','塔罗','免费'],
      strings:{
        'Recommended Saju':'精选八字内容','Curated':'策展',
        'Lifetime Chart':'一生总览八字','4 Pillars & Elements':'四柱八字 · 五行',
        '2027 Outlook':'2027新年运势','Yearly Direction':'年度走向',
        'Couple Match':'情侣合盘','Two-Chart Harmony':'两人契合度',
        'Daily Fortune':'今日运势','Daily':'每日',
        'Today Energy':'今日能量','Day Pillar Focus':'日柱重点',
        'Tarot Reflection':'塔罗占卜','Card Symbolism':'牌意指引',
        'Love, Reunion & Match':'恋爱 · 复合 · 合盘','Relations':'缘分',
        'Love & Marriage':'恋爱与婚姻','Relationship Rhythm':'感情模式',
        'Reunion Ties':'复合与缘分','Timing & Reflection':'关系脉络',
        'Wealth & Success':'财富与成功','Money Habits':'理财倾向',
        'Career & Business':'职业与事业','Best Environments':'适合环境',
        'All':'全部','Start Reading':'开始解读','Preview':'预览',
        'AD · Placeholder':'AD · 广告位',
        'For entertainment and self-reflection only.':'仅供娱乐与自我反思参考。'
      },
      greetings:{
        oracle:'欢迎光临。四柱八字为您照亮前行的节奏。',
        moonlight:'在柔和月光下，让我们一同倾听您心底的缘分。',
        dragon:'稳步准备之人，终将迎来金色的财富机遇。',
        gumiho:'请安心诉说，我会静静倾听您未说出口的心事。',
        tiger:'让我们一起寻找最能展现您光芒与实力的方向。',
        redthread:'每段缘分都由红线相连，让我们温柔地看清脉络。',
        starlight:'今天为您带来点亮日常的星光运势。',
        azure:'让我们以沉静智慧，眺望未来十年的大运起伏。',
        darkmoon:'放缓呼吸，凭直觉抽出此刻呼唤您的那张牌。',
        phoenix:'新的一年正在开启，愿您轻盈迈向下一篇章。'
      }
    },
    'zh-TW': {
      recTitle:'精選八字內容', recSub:'策展',
      chips:['全部','綜合','戀愛','配對','復合','財運','事業','創業','年運','塔羅','免費'],
      strings:{
        'Recommended Saju':'精選八字內容','Curated':'策展',
        'Lifetime Chart':'一生總覽八字','4 Pillars & Elements':'四柱八字 · 五行',
        '2027 Outlook':'2027新年運勢','Yearly Direction':'年度走向',
        'Couple Match':'情侶合盤','Two-Chart Harmony':'兩人契合度',
        'Daily Fortune':'今日運勢','Daily':'每日',
        'Today Energy':'今日能量','Day Pillar Focus':'日柱重點',
        'Tarot Reflection':'塔羅占卜','Card Symbolism':'牌意指引',
        'Love, Reunion & Match':'戀愛 · 復合 · 合盤','Relations':'緣分',
        'Love & Marriage':'戀愛與婚姻','Relationship Rhythm':'感情模式',
        'Reunion Ties':'復合與緣分','Timing & Reflection':'關係脈絡',
        'Wealth & Success':'財富與成功','Money Habits':'理財傾向',
        'Career & Business':'職業與事業','Best Environments':'適合環境',
        'All':'全部','Start Reading':'開始解讀','Preview':'預覽',
        'AD · Placeholder':'AD · 廣告位',
        'For entertainment and self-reflection only.':'僅供娛樂與自我反思參考。'
      },
      greetings:{
        oracle:'歡迎光臨。四柱八字為您照亮前行的節奏。',
        moonlight:'在柔和月光下，讓我們一同傾聽您心底的緣分。',
        dragon:'穩步準備之人，終將迎來金色的財富機遇。',
        gumiho:'請安心訴說，我會靜靜傾聽您未說出口的心事。',
        tiger:'讓我們一起尋找最能展現您光芒與實力的方向。',
        redthread:'每段緣分都由紅線相連，讓我們溫柔地看清脈絡。',
        starlight:'今天為您帶來點亮日常的星光運勢。',
        azure:'讓我們以沉靜智慧，眺望未來十年的大運起伏。',
        darkmoon:'放緩呼吸，憑直覺抽出此刻呼喚您的那張牌。',
        phoenix:'新的一年正在開啟，願您輕盈邁向下一篇章。'
      }
    },
    es: {
      recTitle:'Saju recomendado', recSub:'Selección',
      chips:['Todo','General','Amor','Compat.','Reenc.','Riqueza','Carrera','Negocio','Año','Tarot','Gratis'],
      strings:{
        'Recommended Saju':'Saju recomendado','Curated':'Selección',
        'Lifetime Chart':'Carta vital completa','4 Pillars & Elements':'4 pilares y elementos',
        '2027 Outlook':'Pronóstico 2027','Yearly Direction':'Dirección del año',
        'Couple Match':'Compatibilidad','Two-Chart Harmony':'Armonía de pareja',
        'Daily Fortune':'Suerte diaria','Daily':'Diario',
        'Today Energy':'Energía de hoy','Day Pillar Focus':'Pilar del día',
        'Tarot Reflection':'Lectura de tarot','Card Symbolism':'Simbolismo de cartas',
        'Love, Reunion & Match':'Amor, reencuentro y pareja','Relations':'Relaciones',
        'Love & Marriage':'Amor y matrimonio','Relationship Rhythm':'Ritmo afectivo',
        'Reunion Ties':'Reencuentro y lazos','Timing & Reflection':'Tiempo y reflexión',
        'Wealth & Success':'Riqueza y éxito','Money Habits':'Hábitos financieros',
        'Career & Business':'Carrera y negocios','Best Environments':'Mejores entornos',
        'All':'Todo','Start Reading':'Ver lectura','Preview':'Vista previa',
        'AD · Placeholder':'AD · Espacio publicitario',
        'For entertainment and self-reflection only.':'Solo para entretenimiento y reflexión personal.'
      },
      greetings:{ oracle:'Bienvenido.' }
    },
    pt: {
      recTitle:'Saju recomendado', recSub:'Curadoria',
      chips:['Tudo','Geral','Amor','Combina','Reenc.','Riqueza','Carreira','Negócio','Ano','Tarô','Grátis'],
      strings:{
        'Recommended Saju':'Saju recomendado','Curated':'Curadoria',
        'Lifetime Chart':'Mapa da vida','4 Pillars & Elements':'4 pilares e elementos',
        '2027 Outlook':'Previsão 2027','Yearly Direction':'Direção do ano',
        'Couple Match':'Afinidade de casal','Two-Chart Harmony':'Harmonia de dois mapas',
        'Daily Fortune':'Sorte diária','Daily':'Diário',
        'Today Energy':'Energia de hoje','Day Pillar Focus':'Pilar do dia',
        'Tarot Reflection':'Reflexão de tarô','Card Symbolism':'Simbolismo das cartas',
        'Love, Reunion & Match':'Amor, reencontro e afinidade','Relations':'Relações',
        'Love & Marriage':'Amor e casamento','Relationship Rhythm':'Ritmo afetivo',
        'Reunion Ties':'Reencontro e laços','Timing & Reflection':'Tempo e reflexão',
        'Wealth & Success':'Riqueza e sucesso','Money Habits':'Hábitos financeiros',
        'Career & Business':'Carreira e negócios','Best Environments':'Melhores ambientes',
        'All':'Tudo','Start Reading':'Ver leitura','Preview':'Prévia',
        'AD · Placeholder':'AD · Espaço de anúncio',
        'For entertainment and self-reflection only.':'Apenas para entretenimento e autorreflexão.'
      },
      greetings:{ oracle:'Bem-vindo.' }
    },
    fr: {
      recTitle:'Saju recommandé', recSub:'Sélection',
      chips:['Tout','Global','Amour','Accord','Retour','Richesse','Carrière','Affaires','Année','Tarot','Gratuit'],
      strings:{
        'Recommended Saju':'Saju recommandé','Curated':'Sélection',
        'Lifetime Chart':'Thème de vie','4 Pillars & Elements':'4 piliers et éléments',
        '2027 Outlook':'Perspectives 2027','Yearly Direction':'Cap de l’année',
        'Couple Match':'Accord de couple','Two-Chart Harmony':'Harmonie des thèmes',
        'Daily Fortune':'Fortune du jour','Daily':'Quotidien',
        'Today Energy':'Énergie du jour','Day Pillar Focus':'Pilier du jour',
        'Tarot Reflection':'Tarot intuitif','Card Symbolism':'Symbolique des cartes',
        'Love, Reunion & Match':'Amour, retour et accord','Relations':'Relations',
        'Love & Marriage':'Amour et mariage','Relationship Rhythm':'Rythme amoureux',
        'Reunion Ties':'Retrouvailles','Timing & Reflection':'Timing et recul',
        'Wealth & Success':'Richesse et succès','Money Habits':'Rapport à l’argent',
        'Career & Business':'Carrière et affaires','Best Environments':'Meilleurs cadres',
        'All':'Tout','Start Reading':'Commencer','Preview':'Aperçu',
        'AD · Placeholder':'AD · Espace pub',
        'For entertainment and self-reflection only.':'À des fins de divertissement et de réflexion personnelle.'
      },
      greetings:{ oracle:'Bienvenue.' }
    },
    de: {
      recTitle:'Empfohlenes Saju', recSub:'Auswahl',
      chips:['Alle','Gesamt','Liebe','Match','Neu','Wohlstand','Beruf','Business','Jahr','Tarot','Gratis'],
      strings:{
        'Recommended Saju':'Empfohlenes Saju','Curated':'Auswahl',
        'Lifetime Chart':'Lebenshoroskop','4 Pillars & Elements':'4 Säulen & Elemente',
        '2027 Outlook':'Ausblick 2027','Yearly Direction':'Jahresrichtung',
        'Couple Match':'Paar-Match','Two-Chart Harmony':'Harmonie zweier Charts',
        'Daily Fortune':'Tagesglück','Daily':'Täglich',
        'Today Energy':'Energie heute','Day Pillar Focus':'Tagessäule',
        'Tarot Reflection':'Tarot-Reflexion','Card Symbolism':'Kartensymbolik',
        'Love, Reunion & Match':'Liebe, Neustart & Match','Relations':'Beziehungen',
        'Love & Marriage':'Liebe & Ehe','Relationship Rhythm':'Beziehungsmuster',
        'Reunion Ties':'Wiedersehen','Timing & Reflection':'Timing & Reflexion',
        'Wealth & Success':'Wohlstand & Erfolg','Money Habits':'Finanzgewohnheiten',
        'Career & Business':'Beruf & Business','Best Environments':'Passende Umfelder',
        'All':'Alle','Start Reading':'Lesung starten','Preview':'Vorschau',
        'AD · Placeholder':'AD · Werbeplatz',
        'For entertainment and self-reflection only.':'Nur zur Unterhaltung und Selbstreflexion.'
      },
      greetings:{ oracle:'Willkommen.' }
    },
    th: {
      recTitle:'ซาจูแนะนำ', recSub:'คัดสรร',
      chips:['ทั้งหมด','รวม','ความรัก','คู่','คืนดี','การเงิน','งาน','ธุรกิจ','รายปี','ไพ่','ฟรี'],
      strings:{
        'Recommended Saju':'ซาจูแนะนำ','Curated':'คัดสรร',
        'Lifetime Chart':'ดวงชะตาตลอดชีวิต','4 Pillars & Elements':'สี่เสา & ธาตุทั้งห้า',
        '2027 Outlook':'ภาพรวมปี 2027','Yearly Direction':'ทิศทางประจำปี',
        'Couple Match':'ดวงสมพงษ์คู่รัก','Two-Chart Harmony':'ความลงตัวของสองดวง',
        'Daily Fortune':'ดวงรายวัน','Daily':'รายวัน',
        'Today Energy':'พลังวันนี้','Day Pillar Focus':'จุดเด่นเสาวัน',
        'Tarot Reflection':'ไพ่ทาโรต์','Card Symbolism':'ความหมายไพ่',
        'Love, Reunion & Match':'ความรัก คืนดี & คู่','Relations':'ความสัมพันธ์',
        'Love & Marriage':'ความรักและการแต่งงาน','Relationship Rhythm':'รูปแบบความรัก',
        'Reunion Ties':'โอกาสคืนดี','Timing & Reflection':'จังหวะและทบทวน',
        'Wealth & Success':'การเงินและความสำเร็จ','Money Habits':'นิสัยการเงิน',
        'Career & Business':'การงานและธุรกิจ','Best Environments':'สภาพแวดล้อมที่เหมาะ',
        'All':'ทั้งหมด','Start Reading':'เริ่มดูดวง','Preview':'ตัวอย่าง',
        'AD · Placeholder':'AD · พื้นที่โฆษณา',
        'For entertainment and self-reflection only.':'เพื่อความบันเทิงและการทบทวนตนเองเท่านั้น'
      },
      greetings:{ oracle:'ยินดีต้อนรับ' }
    },
    vi: {
      recTitle:'Saju đề xuất', recSub:'Tuyển chọn',
      chips:['Tất cả','Tổng quan','Tình yêu','Hợp','Quay lại','Tài lộc','Sự nghiệp','Kinh doanh','Năm','Tarot','Miễn phí'],
      strings:{
        'Recommended Saju':'Saju đề xuất','Curated':'Tuyển chọn',
        'Lifetime Chart':'Lá số trọn đời','4 Pillars & Elements':'Tứ trụ & Ngũ hành',
        '2027 Outlook':'Tổng quan 2027','Yearly Direction':'Định hướng năm',
        'Couple Match':'Hợp đôi','Two-Chart Harmony':'Độ hòa hợp hai lá số',
        'Daily Fortune':'Vận trình hôm nay','Daily':'Hằng ngày',
        'Today Energy':'Năng lượng hôm nay','Day Pillar Focus':'Trọng tâm trụ ngày',
        'Tarot Reflection':'Tarot chiêm nghiệm','Card Symbolism':'Biểu tượng lá bài',
        'Love, Reunion & Match':'Tình yêu, quay lại & hợp đôi','Relations':'Mối quan hệ',
        'Love & Marriage':'Tình yêu & hôn nhân','Relationship Rhythm':'Nhịp tình cảm',
        'Reunion Ties':'Cơ hội quay lại','Timing & Reflection':'Thời điểm & suy ngẫm',
        'Wealth & Success':'Tài lộc & thành công','Money Habits':'Thói quen tài chính',
        'Career & Business':'Nghề nghiệp & kinh doanh','Best Environments':'Môi trường phù hợp',
        'All':'Tất cả','Start Reading':'Xem ngay','Preview':'Xem trước',
        'AD · Placeholder':'AD · Vị trí quảng cáo',
        'For entertainment and self-reflection only.':'Chỉ mang tính giải trí và tự chiêm nghiệm.'
      },
      greetings:{ oracle:'Chào mừng bạn.' }
    },
    id: {
      recTitle:'Saju Pilihan', recSub:'Kurasi',
      chips:['Semua','Umum','Cinta','Cocok','Rujuk','Rezeki','Karier','Bisnis','Tahun','Tarot','Gratis'],
      strings:{
        'Recommended Saju':'Saju Pilihan','Curasi':'Kurasi','Curated':'Kurasi',
        'Lifetime Chart':'Peta Hidup Lengkap','4 Pillars & Elements':'4 Pilar & Elemen',
        '2027 Outlook':'Prospek 2027','Yearly Direction':'Arah Tahunan',
        'Couple Match':'Kecocokan Pasangan','Two-Chart Harmony':'Harmoni Dua Peta',
        'Daily Fortune':'Peruntungan Harian','Daily':'Harian',
        'Today Energy':'Energi Hari Ini','Day Pillar Focus':'Fokus Pilar Hari',
        'Tarot Reflection':'Refleksi Tarot','Card Symbolism':'Simbol Kartu',
        'Love, Reunion & Match':'Cinta, Rujuk & Cocok','Relations':'Relasi',
        'Love & Marriage':'Cinta & Pernikahan','Relationship Rhythm':'Pola Hubungan',
        'Reunion Ties':'Rujuk & Ikatan','Timing & Reflection':'Waktu & Refleksi',
        'Wealth & Success':'Rezeki & Sukses','Money Habits':'Kebiasaan Finansial',
        'Career & Business':'Karier & Bisnis','Best Environments':'Lingkungan Terbaik',
        'All':'Semua','Start Reading':'Mulai Baca','Preview':'Pratinjau',
        'AD · Placeholder':'AD · Ruang Iklan',
        'For entertainment and self-reflection only.':'Hanya untuk hiburan dan refleksi diri.'
      },
      greetings:{ oracle:'Selamat datang.' }
    }
  };

  // Build reverse lookup so switching FROM ANY language (e.g., ja -> es or ko -> en) ALWAYS maps back cleanly!
  var REVERSE_MAP = {};
  Object.keys(FULL_I18N).forEach(function(lk){
    var s = FULL_I18N[lk].strings || {};
    Object.keys(s).forEach(function(enKey){
      var val = s[enKey];
      if (val) REVERSE_MAP[val] = enKey;
    });
  });

  function getLang() {
    var c = localStorage.getItem('ksd2_lang') || (typeof window.lang === 'string' ? window.lang : 'en');
    return c === 'zh' ? 'zh-CN' : (FULL_I18N[c] ? c : 'en');
  }

  function applyFullI18n() {
    var c = getLang();
    var d = FULL_I18N[c] || FULL_I18N.en;
    var dict = d.strings || {};

    // 1. Update ALL 11 category chips
    var chipBtns = document.querySelectorAll('#cat-chips button, .chips button, .chip-row button');
    chipBtns.forEach(function(b, idx){
      if (d.chips[idx] && b.textContent !== d.chips[idx]) b.textContent = d.chips[idx];
    });

    // 2. Sweep text nodes cleanly (NO MutationObserver — zero freeze!)
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') continue;
      var raw = node.nodeValue;
      var trimmed = (raw || '').trim();
      if (!trimmed || trimmed.length > 80) continue;
      var canon = REVERSE_MAP[trimmed] || (dict[trimmed] ? trimmed : null);
      if (canon && dict[canon] && dict[canon] !== trimmed) {
        node.nodeValue = raw.replace(trimmed, dict[canon]);
      }
    }
  }

  global.FULL_I18N = FULL_I18N;
  global.applyFullI18n = applyFullI18n;
  global.getNativeGreeting = function(charId) {
    var d = FULL_I18N[getLang()] || FULL_I18N.en;
    return (d.greetings && d.greetings[charId]) || FULL_I18N.en.greetings[charId] || '';
  };
})(window);
