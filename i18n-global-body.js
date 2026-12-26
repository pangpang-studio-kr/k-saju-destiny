/* K-SAJU DESTINY — Global 12-Language Body & Terms Pack v1.0.0
 * Default language: 'en' (English). Zero paid APIs.
 * Covers: 5 Elements profiles, 12 monthly themes, 9 Saju product labels & disclaimers,
 * Tarot 78 card names (22 Major + 4 Suits x 14 Ranks + Upright/Reversed),
 * Account / Payment / Review / Legal / PDF Print UI strings.
 */
(function () {
  'use strict';

  var LANGS = ['en','ko','ja','zh-CN','zh-TW','es','pt','fr','de','th','vi','id'];

  var EL_12 = {
    en: {
      wood:  { name:'Wood (木)',  trait:'growth, planning, and strong initiative', career:'education, branding, design, content, startups', wealth:'steady long-term asset growth', love:'mutual growth and caring support', conflict:'moving too fast or stubbornness' },
      fire:  { name:'Fire (火)',  trait:'passion, expressiveness, and bright leadership', career:'sales, marketing, media, coaching, public roles', wealth:'spotting opportunities and expansion', love:'honest affection and spark', conflict:'emotional swings or hasty words' },
      earth: { name:'Earth (土)', trait:'trust, stability, and grounded warmth', career:'management, real estate, operations, finance, mediation', wealth:'stable saving and risk control', love:'lasting trust and everyday security', conflict:'holding feelings in too long' },
      metal: { name:'Metal (金)', trait:'decisiveness, principles, and sharp execution', career:'engineering, law, accounting, analytics, quality', wealth:'disciplined efficiency and clear standards', love:'respect, clarity, and mature boundaries', conflict:'blunt phrasing sounding cold' },
      water: { name:'Water (水)', trait:'wisdom, flexibility, and deep intuition', career:'research, IT, trade, consulting, writing', wealth:'flexible flow and diversification', love:'deep conversation and emotional empathy', conflict:'overthinking or emotional distance' }
    },
    ko: {
      wood:  { name:'목(木)',  trait:'성장과 기획, 새로운 일을 시작하는 추진력', career:'기획·교육·콘텐츠·브랜딩·디자인·창업', wealth:'꾸준히 키우는 장기 자산형', love:'배려와 함께 성장하는 관계를 중시', conflict:'고집이 세지거나 서두를 때 마찰' },
      fire:  { name:'화(火)',  trait:'열정과 표현력, 사람들을 이끄는 밝은 에너지', career:'영업·마케팅·미디어·공연·상담·리더십', wealth:'기회를 빠르게 포착하는 확장형', love:'솔직한 감정 표현과 설렘을 중시', conflict:'감정 기복이나 성급한 말로 오해' },
      earth: { name:'토(土)',  trait:'신뢰와 안정감, 중심을 잡아 주는 포용력', career:'관리·부동산·운영·중재·금융·제조', wealth:'안정적 축적과 리스크 관리형', love:'변함없는 신뢰와 생활의 안정을 중시', conflict:'속마음을 참고 쌓아 두다 늦게 표현' },
      metal: { name:'금(金)',  trait:'결단력과 원칙, 깔끔한 정리와 실행력', career:'엔지니어링·법률·회계·분석·품질·전문직', wealth:'효율과 기준이 분명한 수익 관리형', love:'존중과 선을 지키는 성숙한 관계', conflict:'직설적인 표현이 차갑게 들릴 수 있음' },
      water: { name:'수(水)',  trait:'지혜와 유연성, 상황을 읽는 직관과 적응력', career:'연구·IT·무역·유통·컨설팅·글쓰기', wealth:'흐름을 읽고 분산하는 유연형', love:'깊은 대화와 정서적 교감을 중시', conflict:'생각이 많아 결정이 늦어지거나 거리감' }
    },
    ja: {
      wood:  { name:'木', trait:'成長と企画力、新しい挑戦を始める推進力', career:'教育・企画・デザイン・コンテンツ・起業', wealth:'着実に育てる長期資産型', love:'互いに支え合い成長する関係', conflict:'急ぎすぎや頑固さによる摩擦' },
      fire:  { name:'火', trait:'情熱と表現力、周囲を明るく導く力', career:'営業・マーケティング・メディア・指導', wealth:'好機を素早く掴む拡張型', love:'素直な愛情表現とときめき', conflict:'感情の波や早まった言葉' },
      earth: { name:'土', trait:'信頼と安定感、周囲を包む包容力', career:'管理・不動産・運営・金融・調整', wealth:'堅実な蓄積とリスク管理型', love:'変わらない信頼と安心感', conflict:'本音を我慢して溜め込みがち' },
      metal: { name:'金', trait:'決断力と原則、洗練された実行力', career:'技術・法務・会計・分析・専門職', wealth:'効率と基準が明確な収益管理型', love:'尊重と節度ある成熟した関係', conflict:'率直すぎて冷たく伝わること' },
      water: { name:'水', trait:'知恵と柔軟性、状況を読む直感力', career:'研究・IT・貿易・コンサル・執筆', wealth:'流れを読み分散する柔軟型', love:'深い対話と心の共鳴', conflict:'考えすぎて距離が生まれること' }
    },
    'zh-CN': {
      wood:  { name:'木', trait:'成长与策划，开启新事物的行动力', career:'教育・品牌・设计・内容・创业', wealth:'稳健成长的长期资产型', love:'彼此包容、共同成长', conflict:'过于固执或操之过急' },
      fire:  { name:'火', trait:'热情与表达力，带动他人的明亮能量', career:'销售・营销・媒体・咨询・领导', wealth:'敏捷把握机会的扩张型', love:'坦率表达与心动感', conflict:'情绪起伏或言辞过急' },
      earth: { name:'土', trait:'信任与稳重，包容且具安定感', career:'管理・房产・运营・金融・协调', wealth:'稳健积累与风险控制型', love:'长久信任与生活安稳', conflict:'压抑心事不愿及时沟通' },
      metal: { name:'金', trait:'果断与原则，利落高效的执行力', career:'工程・法律・会计・分析・专业岗位', wealth:'重效率与标准的收益管理型', love:'彼此尊重的成熟边界感', conflict:'过于直白让人觉得冷漠' },
      water: { name:'水', trait:'智慧与灵活，洞察局势的直觉力', career:'研究・IT・贸易・顾问・写作', wealth:'顺势分散的灵活理财型', love:'深度交流与情感共鸣', conflict:'思虑过多导致迟疑或疏离' }
    },
    'zh-TW': {
      wood:  { name:'木', trait:'成長與策劃，開啟新事物的行動力', career:'教育・品牌・設計・內容・創業', wealth:'穩健成長的長期資產型', love:'彼此包容、共同成長', conflict:'過於固執或操之過急' },
      fire:  { name:'火', trait:'熱情與表達力，帶動他人的明亮能量', career:'業務・行銷・媒體・顧問・領導', wealth:'敏捷把握機會的擴張型', love:'坦率表達與心動感', conflict:'情緒起伏或言辭過急' },
      earth: { name:'土', trait:'信任與穩重，包容且具安定感', career:'管理・房產・營運・金融・協調', wealth:'穩健累積與風險控管型', love:'長久信任與生活安穩', conflict:'壓抑心事不願及時溝通' },
      metal: { name:'金', trait:'果斷與原則，俐落高效的執行力', career:'工程・法律・會計・分析・專業職', wealth:'重效率與標準的收益管理型', love:'彼此尊重的成熟界線感', conflict:'過於直白讓人覺得冷漠' },
      water: { name:'水', trait:'智慧與靈活，洞察局勢的直覺力', career:'研究・IT・貿易・顧問・寫作', wealth:'順勢分散的靈活理財型', love:'深度交流與情感共鳴', conflict:'思慮過多導致遲疑或疏離' }
    },
    es: {
      wood:  { name:'Madera', trait:'crecimiento, planificación e iniciativa', career:'educación, branding, diseño, contenido, startups', wealth:'crecimiento patrimonial constante', love:'apoyo mutuo y crecimiento', conflict:'impaciencia o terquedad' },
      fire:  { name:'Fuego',  trait:'pasión, expresión y liderazgo brillante', career:'ventas, marketing, medios, coaching', wealth:'detección rápida de oportunidades', love:'afecto sincero y chispa', conflict:'altibajos emocionales o prisa al hablar' },
      earth: { name:'Tierra', trait:'confianza, estabilidad y calidez', career:'gestión, inmobiliaria, finanzas, mediación', wealth:'ahorro estable y control de riesgo', love:'confianza duradera y seguridad', conflict:'guardar demasiado las emociones' },
      metal: { name:'Metal',  trait:'decisión, principios y ejecución precisa', career:'ingeniería, derecho, contabilidad, análisis', wealth:'eficiencia y criterios claros', love:'respeto y límites maduros', conflict:'franqueza que suena fría' },
      water: { name:'Agua',   trait:'sabiduría, flexibilidad e intuición', career:'investigación, TI, consultoría, escritura', wealth:'flujo flexible y diversificación', love:'conversación profunda y empatía', conflict:'pensar demasiado o tomar distancia' }
    },
    pt: {
      wood:  { name:'Madeira', trait:'crescimento, planejamento e iniciativa', career:'educação, branding, design, conteúdo', wealth:'crescimento patrimonial constante', love:'apoio mútuo e evolução', conflict:'impaciência ou teimosia' },
      fire:  { name:'Fogo',    trait:'paixão, expressão e liderança vibrante', career:'vendas, marketing, mídia, mentoria', wealth:'oportunidades rápidas e expansão', love:'afeto sincero e conexão', conflict:'oscilações emocionais ou fala apressada' },
      earth: { name:'Terra',   trait:'confiança, estabilidade e acolhimento', career:'gestão, imóveis, operações, finanças', wealth:'acúmulo estável e gestão de risco', love:'confiança duradoura e segurança', conflict:'guardar sentimentos por tempo demais' },
      metal: { name:'Metal',   trait:'decisão, princípios e execução firme', career:'engenharia, direito, contabilidade, análise', wealth:'eficiência e padrões claros', love:'respeito e limites maduros', conflict:'franqueza que pode soar fria' },
      water: { name:'Água',    trait:'sabedoria, flexibilidade e intuição', career:'pesquisa, TI, consultoria, escrita', wealth:'fluxo flexível e diversificação', love:'diálogo profundo e empatia', conflict:'pensar demais ou se afastar' }
    },
    fr: {
      wood:  { name:'Bois',  trait:'croissance, vision et esprit d’initiative', career:'éducation, branding, design, contenu', wealth:'croissance durable à long terme', love:'soutien mutuel et évolution', conflict:'impatience ou entêtement' },
      fire:  { name:'Feu',   trait:'passion, expression et rayonnement', career:'vente, marketing, médias, accompagnement', wealth:'opportunités rapides et expansion', love:'affection sincère et élan', conflict:'émotions vives ou paroles hâtives' },
      earth: { name:'Terre', trait:'confiance, stabilité et bienveillance', career:'gestion, immobilier, finance, médiation', wealth:'épargne stable et prudence', love:'confiance durable et sécurité', conflict:'retenir trop longtemps ses émotions' },
      metal: { name:'Métal', trait:'décision, rigueur et exécution nette', career:'ingénierie, droit, comptabilité, analyse', wealth:'efficacité et critères précis', love:'respect et maturité', conflict:'franchise perçue comme froide' },
      water: { name:'Eau',   trait:'sagesse, souplesse et intuition', career:'recherche, IT, conseil, écriture', wealth:'flexibilité et diversification', love:'dialogue profond et empathie', conflict:'trop réfléchir ou prendre distance' }
    },
    de: {
      wood:  { name:'Holz',   trait:'Wachstum, Planung und Initiative', career:'Bildung, Branding, Design, Content', wealth:'stetiger langfristiger Aufbau', love:'gegenseitiges Wachstum und Fürsorge', conflict:'Ungeduld oder Sturheit' },
      fire:  { name:'Feuer',  trait:'Leidenschaft, Ausdruck und Strahlkraft', career:'Vertrieb, Marketing, Medien, Coaching', wealth:'Chancen schnell erkennen', love:'ehrliche Zuneigung und Begeisterung', conflict:'Gefühlsschwankungen oder schnelle Worte' },
      earth: { name:'Erde',   trait:'Vertrauen, Stabilität und Wärme', career:'Management, Immobilien, Finanzen', wealth:'stabile Rücklagen und Risikokontrolle', love:'beständiges Vertrauen und Sicherheit', conflict:'Gefühle zu lange zurückhalten' },
      metal: { name:'Metall', trait:'Entschlossenheit, Prinzipien und Präzision', career:'Technik, Recht, Buchhaltung, Analyse', wealth:'Disziplin und klare Standards', love:'Respekt und reife Grenzen', conflict:'Direktheit, die kühl wirkt' },
      water: { name:'Wasser', trait:'Weisheit, Flexibilität und Intuition', career:'Forschung, IT, Beratung, Schreiben', wealth:'flexible Streuung', love:'tiefe Gespräche und Empathie', conflict:'Überdenken oder Distanz' }
    },
    th: {
      wood:  { name:'ไม้', trait:'การเติบโต การวางแผน และความริเริ่ม', career:'การศึกษา แบรนด์ดิ้ง ดีไซน์ คอนเทนต์', wealth:'การเติบโตระยะยาวอย่างมั่นคง', love:'เติบโตและดูแลกันและกัน', conflict:'ใจร้อนหรือดื้อรั้น' },
      fire:  { name:'ไฟ', trait:'ความมุ่งมั่น การแสดงออก และพลังบวก', career:'งานขาย การตลาด สื่อ โค้ชชิ่ง', wealth:'จับโอกาสเร็วและขยายตัว', love:'ความจริงใจและความตื่นเต้น', conflict:'อารมณ์แกว่งหรือคำพูดเร่งรีบ' },
      earth: { name:'ดิน', trait:'ความน่าเชื่อถือ มั่นคง และอบอุ่น', career:'บริหาร อสังหาฯ การเงิน การประสานงาน', wealth:'สะสมมั่นคงและคุมความเสี่ยง', love:'ความไว้วางใจระยะยาว', conflict:'เก็บความรู้สึกไว้นานเกินไป' },
      metal: { name:'ทอง', trait:'ความเด็ดขาด หลักการ และลงมือชัดเจน', career:'วิศวกรรม กฎหมาย บัญชี วิเคราะห์', wealth:'มีวินัยและมาตรฐานชัดเจน', love:'เคารพและขอบเขตที่เหมาะสม', conflict:'ตรงไปตรงมาจนดูเย็นชา' },
      water: { name:'น้ำ', trait:'ปัญญา ยืดหยุ่น และสัญชาตญาณ', career:'วิจัย ไอที ที่ปรึกษา งานเขียน', wealth:'ปรับตัวและกระจายความเสี่ยง', love:'การพูดคุยลึกซึ้งและเข้าใจกัน', conflict:'คิดมากหรือเว้นระยะห่าง' }
    },
    vi: {
      wood:  { name:'Mộc',  trait:'phát triển, hoạch định và chủ động', career:'giáo dục, thương hiệu, thiết kế, nội dung', wealth:'tích lũy bền vững dài hạn', love:'cùng đồng hành và phát triển', conflict:'nóng vội hoặc cứng nhắc' },
      fire:  { name:'Hỏa',  trait:'nhiệt huyết, biểu đạt và dẫn dắt', career:'kinh doanh, marketing, truyền thông', wealth:'nắm bắt cơ hội nhanh', love:'chân thành và giàu cảm xúc', conflict:'dễ dao động cảm xúc hoặc nói vội' },
      earth: { name:'Thổ',  trait:'đáng tin cậy, ổn định và bao dung', career:'quản lý, bất động sản, tài chính', wealth:'tích lũy an toàn, quản trị rủi ro', love:'niềm tin lâu dài và vững chắc', conflict:'giữ trong lòng quá lâu' },
      metal: { name:'Kim',  trait:'quyết đoán, nguyên tắc và thực thi', career:'kỹ thuật, luật, kế toán, phân tích', wealth:'kỷ luật và tiêu chuẩn rõ ràng', love:'tôn trọng và ranh giới rõ ràng', conflict:'thẳng thắn dễ nghe lạnh lùng' },
      water: { name:'Thủy', trait:'trí tuệ, linh hoạt và trực giác sâu', career:'nghiên cứu, IT, tư vấn, viết lách', wealth:'linh hoạt và đa dạng hóa', love:'trò chuyện sâu sắc và thấu cảm', conflict:'suy nghĩ quá nhiều hoặc xa cách' }
    },
    id: {
      wood:  { name:'Kayu',  trait:'pertumbuhan, perencanaan, dan inisiatif', career:'pendidikan, branding, desain, konten', wealth:'pertumbuhan aset jangka panjang', love:'tumbuh dan saling mendukung', conflict:'terburu-buru atau keras kepala' },
      fire:  { name:'Api',   trait:'semangat, ekspresi, dan kepemimpinan', career:'penjualan, pemasaran, media, coaching', wealth:'peka peluang dan ekspansi', love:'kasih sayang tulus dan hangat', conflict:'emosi naik-turun atau kata tergesa' },
      earth: { name:'Tanah', trait:'kepercayaan, stabilitas, dan kehangatan', career:'manajemen, properti, keuangan', wealth:'tabungan stabil dan kontrol risiko', love:'kepercayaan jangka panjang', conflict:'memendam perasaan terlalu lama' },
      metal: { name:'Logam', trait:'ketegasan, prinsip, dan eksekusi rapi', career:'teknik, hukum, akuntansi, analitik', wealth:'efisiensi dan standar jelas', love:'saling menghormati dan dewasa', conflict:'terlalu lugas terasa dingin' },
      water: { name:'Air',   trait:'kebijaksanaan, fleksibilitas, dan intuisi', career:'riset, IT, konsultasi, penulisan', wealth:'fleksibel dan diversifikasi', love:'obrolan mendalam dan empati', conflict:'terlalu banyak berpikir atau menjaga jarak' }
    }
  };

  var COMMON_UI_12 = {
    en:     { backHome:'← Home', tarotTitle:'Dark Moon 78-Card Tarot', tarotSub:'78 original illustrated cards reflecting your inner path.', upright:'Upright', reversed:'Reversed', pdf:'Print / Save PDF', terms:'Terms', privacy:'Privacy', login:'Sign In', signup:'Sign Up', vault:'Vault', settings:'Settings', reviews:'Reviews', pay:'Checkout', sub:'Subscribe' },
    ko:     { backHome:'← 홈으로', tarotTitle:'흑월 78장 고유 타로', tarotSub:'당신의 마음을 비추는 78장 오리지널 타로 카드', upright:'정방향', reversed:'역방향', pdf:'PDF 인쇄 / 저장', terms:'이용약관', privacy:'개인정보처리방침', login:'로그인', signup:'회원가입', vault:'보관함', settings:'설정', reviews:'후기', pay:'결제', sub:'구독' },
    ja:     { backHome:'← ホーム', tarotTitle:'黒月 78枚オリジナルタロット', tarotSub:'あなたの心を映す78枚のオリジナルタロットカード', upright:'正位置', reversed:'逆位置', pdf:'PDF 印刷 / 保存', terms:'利用規約', privacy:'プライバシー', login:'ログイン', signup:'新規登録', vault:'保管庫', settings:'設定', reviews:'レビュー', pay:'決済', sub:'購読' },
    'zh-CN':{ backHome:'← 首页', tarotTitle:'黑月 78张原创塔罗', tarotSub:'映照内心的78张原创塔罗牌', upright:'正位', reversed:'逆位', pdf:'打印 / 保存 PDF', terms:'服务条款', privacy:'隐私政策', login:'登录', signup:'注册', vault:'收藏', settings:'设置', reviews:'评价', pay:'结算', sub:'订阅' },
    'zh-TW':{ backHome:'← 首頁', tarotTitle:'黑月 78張原創塔羅', tarotSub:'映照內心的78張原創塔羅牌', upright:'正位', reversed:'逆位', pdf:'列印 / 儲存 PDF', terms:'服務條款', privacy:'隱私權政策', login:'登入', signup:'註冊', vault:'收藏', settings:'設定', reviews:'評價', pay:'結帳', sub:'訂閱' },
    es:     { backHome:'← Inicio', tarotTitle:'Tarot Luna Oscura 78 Cartas', tarotSub:'78 cartas originales que reflejan tu camino interior.', upright:'Derecha', reversed:'Invertida', pdf:'Imprimir / PDF', terms:'Términos', privacy:'Privacidad', login:'Entrar', signup:'Registro', vault:'Archivo', settings:'Ajustes', reviews:'Reseñas', pay:'Pagar', sub:'Suscripción' },
    pt:     { backHome:'← Início', tarotTitle:'Tarô Lua Negra 78 Cartas', tarotSub:'78 cartas originais refletindo seu caminho interior.', upright:'Normal', reversed:'Invertida', pdf:'Imprimir / PDF', terms:'Termos', privacy:'Privacidade', login:'Entrar', signup:'Cadastro', vault:'Cofre', settings:'Ajustes', reviews:'Avaliações', pay:'Pagar', sub:'Assinatura' },
    fr:     { backHome:'← Accueil', tarotTitle:'Tarot Lune Noire 78 Cartes', tarotSub:'78 cartes originales reflétant votre chemin intérieur.', upright:'À l’endroit', reversed:'Renversée', pdf:'Imprimer / PDF', terms:'Conditions', privacy:'Confidentialité', login:'Connexion', signup:'Inscription', vault:'Coffre', settings:'Réglages', reviews:'Avis', pay:'Payer', sub:'Abonnement' },
    de:     { backHome:'← Start', tarotTitle:'Dunkelmond-Tarot 78 Karten', tarotSub:'78 Originalkarten als Spiegel deines inneren Weges.', upright:'Aufrecht', reversed:'Umgekehrt', pdf:'Drucken / PDF', terms:'AGB', privacy:'Datenschutz', login:'Anmelden', signup:'Registrieren', vault:'Archiv', settings:'Einstellungen', reviews:'Bewertungen', pay:'Bezahlen', sub:'Abo' },
    th:     { backHome:'← หน้าแรก', tarotTitle:'ไพ่ทาโรต์จันทร์ทมิฬ 78 ใบ', tarotSub:'ไพ่ต้นฉบับ 78 ใบที่สะท้อนเส้นทางภายในของคุณ', upright:'หัวตั้ง', reversed:'หัวกลับ', pdf:'พิมพ์ / PDF', terms:'ข้อตกลง', privacy:'ความเป็นส่วนตัว', login:'เข้าสู่ระบบ', signup:'สมัครสมาชิก', vault:'คลัง', settings:'ตั้งค่า', reviews:'รีวิว', pay:'ชำระเงิน', sub:'สมัครรายเดือน' },
    vi:     { backHome:'← Trang chủ', tarotTitle:'Tarot Hắc Nguyệt 78 Lá', tarotSub:'78 lá bài gốc phản chiếu hành trình nội tâm.', upright:'Xuôi', reversed:'Ngược', pdf:'In / Lưu PDF', terms:'Điều khoản', privacy:'Bảo mật', login:'Đăng nhập', signup:'Đăng ký', vault:'Lưu trữ', settings:'Cài đặt', reviews:'Đánh giá', pay:'Thanh toán', sub:'Đăng ký gói' },
    id:     { backHome:'← Beranda', tarotTitle:'Tarot Bulan Gelap 78 Kartu', tarotSub:'78 kartu orisinal yang memantulkan perjalanan batinmu.', upright:'Tegak', reversed:'Terbalik', pdf:'Cetak / PDF', terms:'Syarat', privacy:'Privasi', login:'Masuk', signup:'Daftar', vault:'Arsip', settings:'Pengaturan', reviews:'Ulasan', pay:'Bayar', sub:'Langganan' }
  };

  function curLang() {
    return localStorage.getItem('ksd2_lang') || localStorage.getItem('ksd_lang') || 'en';
  }

  function applyCommonUi() {
    var l = curLang();
    var c = COMMON_UI_12[l] || COMMON_UI_12.en;
    var back = document.getElementById('btn-tarot-back');
    if (back) back.textContent = c.backHome;
    var tPanel = document.getElementById('ksd-t78-panel');
    if (tPanel) {
      var h = tPanel.querySelector('h2, h3');
      if (h) h.textContent = c.tarotTitle;
      var p = tPanel.querySelector('p');
      if (p) p.textContent = c.tarotSub;
    }
  }


  // On-demand lazy loader: fetches ONLY the selected ./lang-{lang}.js file!
  window.KSD_LOAD_LOCALE = function (lang, cb) {
    var l = (LANGS.indexOf(lang) >= 0) ? lang : 'en';
    window.KSD_LOCALES = window.KSD_LOCALES || {};
    if (window.KSD_LOCALES[l]) { if (cb) cb(window.KSD_LOCALES[l]); return; }
    var sc = document.createElement('script');
    sc.src = './lang-' + l + '.js';
    sc.async = true;
    sc.onload = function () { if (cb) cb(window.KSD_LOCALES[l] || null); };
    sc.onerror = function () { if (cb) cb(null); };
    document.head.appendChild(sc);
  };

  window.KSD_I18N_BODY = {
    version: '1.0.0',
    langs: LANGS,
    EL_12: EL_12,
    COMMON_UI_12: COMMON_UI_12,
    curLang: curLang,
    getEl: function (elKey, lang) {
      var l = lang || curLang();
      var pack = EL_12[l] || EL_12.en;
      return pack[elKey] || EL_12.en.wood;
    },
    getUi: function (lang) {
      return COMMON_UI_12[lang || curLang()] || COMMON_UI_12.en;
    },
    applyCommonUi: applyCommonUi
  };

  document.addEventListener('DOMContentLoaded', function () { setTimeout(applyCommonUi, 180); });
  document.addEventListener('click', function (ev) {
    if (ev.target && ev.target.closest('[data-lang], #sheet-lang button')) {
      setTimeout(applyCommonUi, 120);
    }
  });
})();
