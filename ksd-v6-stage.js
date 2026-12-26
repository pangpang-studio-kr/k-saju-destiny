/* K-SAJU DESTINY — Clean All-9 Single-Character Stage (Exact Verified Schema) */
(function () {
  'use strict';

  var FREE_UI = {
    en:      { name:'Starlight Seer',  role:'Daily Fortune · Basic Saju · 1-Card Tarot', cta:'Explore Free Readings', title:'Choose a Free Reading', daily:'Daily Fortune', basic:'Basic Saju', tarot1:'Tarot 1-Card', close:'Close' },
    ko:      { name:'별빛 무녀',       role:'오늘의 운세 · 기본 사주 · 타로 1장',        cta:'무료운세 보러가기',     title:'무료 상품 선택',        daily:'오늘의 운세',   basic:'기본 사주',  tarot1:'타로 1장',     close:'닫기' },
    ja:      { name:'星光の巫女',       role:'今日の運勢 · 基本四柱推命 · タロット1枚',    cta:'無料運勢を見に行く',    title:'無料メニューを選択',    daily:'今日の運勢',   basic:'基本四柱推命',tarot1:'タロット1枚',  close:'閉じる' },
    'zh-CN': { name:'星光巫女',         role:'今日运势 · 基础八字 · 塔罗1张',              cta:'查看免费运势',          title:'选择免费项目',          daily:'今日运势',     basic:'基础八字',   tarot1:'塔罗1张',      close:'关闭' },
    'zh-TW': { name:'星光巫女',         role:'今日運勢 · 基礎八字 · 塔羅1張',              cta:'查看免費運勢',          title:'選擇免費項目',          daily:'今日運勢',     basic:'基礎八字',   tarot1:'塔羅1張',      close:'關閉' },
    es:      { name:'Vidente Estelar',  role:'Fortuna Diaria · Saju Básico · Tarot 1',    cta:'Ver Lecturas Gratis',   title:'Elige tu lectura gratis',daily:'Fortuna Diaria',basic:'Saju Básico',tarot1:'Tarot 1 Carta',close:'Cerrar' },
    pt:      { name:'Vidente Estelar',  role:'Sorte Diária · Saju Básico · Tarô 1',       cta:'Ver Leituras Grátis',   title:'Escolha sua leitura',   daily:'Sorte Diária', basic:'Saju Básico',tarot1:'Tarô 1 Carta', close:'Fechar' },
    fr:      { name:'Voyante Stellaire',role:'Fortune du Jour · Saju · Tarot 1 Carte',    cta:'Voir Lectures Gratuites',title:'Choisir une lecture',  daily:'Fortune du Jour',basic:'Saju de Base',tarot1:'Tarot 1 Carte',close:'Fermer' },
    de:      { name:'Sternenseherin',   role:'Tagesglück · Basis-Saju · 1 Tarotkarte',    cta:'Gratis-Deutung öffnen', title:'Gratis-Angebot wählen', daily:'Tagesglück',   basic:'Basis-Saju', tarot1:'1 Tarotkarte', close:'Schließen' },
    th:      { name:'แม่หมอแสงดาว',     role:'ดวงรายวัน · ซาจูพื้นฐาน · ไพ่ทาโรต์ 1 ใบ', cta:'ดูดวงฟรีตอนนี้',        title:'เลือกดูดวงฟรี',         daily:'ดวงรายวัน',    basic:'ซาจูพื้นฐาน',tarot1:'ไพ่ทาโรต์ 1 ใบ',close:'ปิด' },
    vi:      { name:'Pháp Sư Ánh Sao',  role:'Vận May Ngày · Tứ Trụ Cơ Bản · Tarot 1',    cta:'Xem Bói Miễn Phí',      title:'Chọn mục miễn phí',     daily:'Vận May Ngày', basic:'Tứ Trụ Cơ Bản',tarot1:'Tarot 1 Lá', close:'Đóng' },
    id:      { name:'Peramal Bintang',  role:'Ramalan Hari Ini · Saju Dasar · Tarot 1',   cta:'Lihat Ramalan Gratis',  title:'Pilih Bacaan Gratis',   daily:'Ramalan Hari Ini',basic:'Saju Dasar',tarot1:'Tarot 1 Kartu',close:'Tutup' }
  };

  function curLang() {
    var l = localStorage.getItem('ksd2_lang') || 'en';
    if (l === 'zh') return 'zh-CN';
    return FREE_UI[l] ? l : 'en';
  }

  function openFreeSheet() {
    var old = document.getElementById('ksd-free-sheet');
    if (old) old.remove();
    var u = FREE_UI[curLang()];

    var ov = document.createElement('div');
    ov.id = 'ksd-free-sheet';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(5,7,14,.84);display:flex;align-items:flex-end;justify-content:center;padding:16px;';

    var card = document.createElement('div');
    card.style.cssText = 'width:100%;max-width:420px;background:#0F1324;border:1px solid rgba(232,213,163,.5);border-radius:18px;padding:18px;color:#F3E6C3;box-shadow:0 20px 50px rgba(0,0,0,.7);';

    var h = document.createElement('div');
    h.textContent = u.title;
    h.style.cssText = 'font-family:Hahmlet,serif;font-size:17px;font-weight:800;color:#F5C542;margin-bottom:14px;';
    card.appendChild(h);

    var opts = [
      ['daily',  u.daily,  'border:1px solid rgba(76,209,135,.65);background:rgba(76,209,135,.15);color:#A7F3D0;'],
      ['basic',  u.basic,  'border:1px solid rgba(232,213,163,.55);background:rgba(245,197,66,.12);color:#F3E6C3;'],
      ['tarot1', u.tarot1, 'border:1px solid rgba(167,139,250,.65);background:rgba(167,139,250,.18);color:#EDE9FE;'],
      ['close',  u.close,  'border:none;background:rgba(255,255,255,.08);color:#CBD5E1;margin-top:4px;']
    ];
    opts.forEach(function (o) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = o[1];
      btn.style.cssText = 'width:100%;padding:13px;margin-bottom:8px;border-radius:12px;font-weight:800;font-size:14px;cursor:pointer;' + o[2];
      btn.onclick = function () {
        ov.remove();
        if (o[0] === 'daily') {
          var fbDaily = document.getElementById('dk-fortune');
          if (fbDaily) fbDaily.click();
          setTimeout(function () {
            var dBox = document.getElementById('ksd9-daily-box') || document.getElementById('ksd9-panel');
            if (dBox) dBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 220);
        } else if (o[0] === 'basic') {
          var showBasicErr = function (fnName, detail) {
            var oldErr = document.getElementById('ksd8-open-err');
            if (oldErr) oldErr.remove();
            var box = document.createElement('div');
            box.id = 'ksd8-open-err';
            box.textContent = '[' + fnName + '] ' + detail;
            box.style.cssText = 'position:fixed;left:16px;right:16px;bottom:92px;z-index:999999;background:#7F1D1D;color:#FEE2E2;border:1px solid #FCA5A5;border-radius:12px;padding:12px 14px;font-size:13px;font-weight:700;text-align:center;';
            document.body.appendChild(box);
            setTimeout(function () { if (box.parentNode) box.remove(); }, 5000);
          };

          try {
            if (typeof window.goTab === 'function') {
              window.goTab('fortune');
            } else {
              document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('on'); });
              var vfFallback = document.getElementById('view-fortune');
              if (vfFallback) vfFallback.classList.add('on');
              document.querySelectorAll('.dock-btn').forEach(function (b) {
                b.classList.toggle('on', b.getAttribute('data-tab') === 'fortune');
              });
            }

            if (!window.ManseryeokEngine) {
              showBasicErr('ManseryeokEngine', 'manseryeok-engine.js 로딩 실패');
              return;
            }

            if (!document.getElementById('ksd8-panel')) {
              if (typeof window.mountStep8Manseryeok === 'function') {
                window.mountStep8Manseryeok();
              } else {
                showBasicErr('mountStep8Manseryeok', '함수를 찾을 수 없습니다.');
                return;
              }
            }

            var tries = 0;
            var waitPanel = function () {
              var mPanel = document.getElementById('ksd8-panel');
              if (mPanel) {
                if (getComputedStyle(mPanel).display === 'none') mPanel.style.display = 'block';
                var calcBtn = document.getElementById('ksd8-calc-btn');
                if (calcBtn && curLang() === 'ko') calcBtn.textContent = '사주 보러가기';
                mPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
                var firstIn = mPanel.querySelector('input, select');
                if (firstIn && firstIn.focus) firstIn.focus();
                return;
              }
              tries += 1;
              if (tries < 30) {
                setTimeout(waitPanel, 50);
              } else {
                showBasicErr('mountStep8Manseryeok', 'ksd8-panel 생성 실패');
              }
            };
            waitPanel();
          } catch (e) {
            showBasicErr('openFreeSheet:basic', (e && e.name ? e.name + ': ' : '') + (e && e.message ? e.message : String(e)));
          }
        } else if (o[0] === 'tarot1') {
          if (typeof window.openDedicatedTarot === 'function') {
            window.openDedicatedTarot();
          }
        }
      };
      card.appendChild(btn);
    });
    ov.appendChild(card);
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    document.body.appendChild(ov);
  }

  function goTabBtn(id) {
    var el = document.getElementById(id);
    if (el) el.click();
  }

  var ENABLED = {
    free: {
      img: 'char-07-starlight.webp',
      alt: 'Starlight Seer',
      ko: '별빛 무녀',
      en: 'Starlight Seer',
      roleKo: '오늘의 운세 · 기본 사주 · 타로 1장',
      roleEn: 'Daily Fortune · Basic Saju · 1-Card Tarot',
      ctaKo: '무료운세 보러가기',
      ctaEn: 'Explore Free Readings',
      border: '#60A5FA99',
      action: function () { openFreeSheet(); }
    },
    tarot: {
      img: 'char-09-darkmoon.webp',
      alt: 'Dark Moon Seer',
      ko: '흑월 점술사',
      en: 'Dark Moon Seer',
      roleKo: '흑월 78장 고유 타로 리딩',
      roleEn: '78-Card Korean Fantasy Tarot',
      ctaKo: '타로 보러가기',
      ctaEn: 'Go to Tarot',
      border: '#A78BFA99',
      action: function () {
        if (typeof window.openDedicatedTarot === 'function') window.openDedicatedTarot();
        setTimeout(function () {
          var tp = document.getElementById('ksd-t78-panel');
          if (tp) tp.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 220);
      }
    },
    love: {
      img: 'char-02-moonlight.webp',
      alt: 'Moonlight Maiden',
      ko: '달빛 선녀',
      en: 'Moonlight Maiden',
      roleKo: '연애운 · 인연 · 설렘과 감정 흐름',
      roleEn: 'Love Luck · Romance · Emotional Flow',
      ctaKo: '사주 보러가기',
      ctaEn: 'Explore Reading',
      border: '#E8D5A399',
      action: function () { goTabBtn('dk-fortune'); }
    },
    compat: {
      img: 'char-06-redthread.webp',
      alt: 'Red Thread Maiden',
      ko: '붉은 실의 신녀',
      en: 'Red Thread Maiden',
      roleKo: '커플 궁합 · 결혼 궁합 · 인간관계',
      roleEn: 'Couple Match · Marriage · Harmony',
      ctaKo: '궁합 보러가기',
      ctaEn: 'Check Match',
      border: '#F8717199',
      action: function () { goTabBtn('dk-compat'); }
    },
    reunion: {
      img: 'char-04-gumiho.webp',
      alt: 'Nine-Tail Fox',
      ko: '천년 구미호',
      en: 'Nine-Tail Fox',
      roleKo: '재회운 · 관계 회복 · 속마음 성찰',
      roleEn: 'Reunion · Reconciliation · Reflection',
      ctaKo: '재회운 보러가기',
      ctaEn: 'Check Reunion',
      border: '#C084FC99',
      action: function () { window.KSD_LAST_CAT = 'reunion'; if (typeof window.goTab === 'function') window.goTab('fortune'); else goTabBtn('dk-fortune'); setTimeout(function () { if (typeof window.KSD_MOUNT_SAJU_AD === 'function') window.KSD_MOUNT_SAJU_AD(); }, 80); }
    },
    wealth: {
      img: 'char-03-dragon.webp',
      alt: 'Golden Dragon King',
      ko: '황금 용왕',
      en: 'Golden Dragon King',
      roleKo: '재물운 · 자산 흐름 · 금전 운세',
      roleEn: 'Wealth Luck · Asset Flow · Prosperity',
      ctaKo: '재물운 보러가기',
      ctaEn: 'Explore Wealth',
      border: '#F5C54299',
      action: function () { goTabBtn('dk-fortune'); }
    },
    career: {
      img: 'char-05-tiger.webp',
      alt: 'White Tiger Spirit',
      ko: '백호 산신령',
      en: 'White Tiger Spirit',
      roleKo: '직업운 · 이직 · 시험 · 승진 흐름',
      roleEn: 'Career · Transition · Advancement',
      ctaKo: '직업운 보러가기',
      ctaEn: 'Explore Career',
      border: '#94A3B899',
      action: function () { goTabBtn('dk-fortune'); }
    },
    business: {
      img: 'char-03-dragon.webp',
      alt: 'Golden Dragon King',
      ko: '황금 용왕',
      en: 'Golden Dragon King',
      roleKo: '사업운 · 창업 · 협업 · 확장 흐름',
      roleEn: 'Business · Growth · Strategy Flow',
      ctaKo: '사업운 보러가기',
      ctaEn: 'Explore Business',
      border: '#F5C54299',
      action: function () { goTabBtn('dk-fortune'); }
    },
    newyear: {
      img: 'char-10-phoenix.webp',
      alt: 'Phoenix Queen',
      ko: '봉황 여왕',
      en: 'Phoenix Queen',
      roleKo: '신년 운세 · 2027 연간 흐름',
      roleEn: '2027 New Year · Annual Outlook',
      ctaKo: '신년운세 보러가기',
      ctaEn: '2027 Outlook',
      border: '#FB923C99',
      action: function () { goTabBtn('dk-fortune'); }
    }
  };


  var STAGE_I18N = {
    free: {
      en:['Starlight Seer','Daily Fortune · Basic Saju · 1-Card Tarot','Explore Free Readings'],
      ko:['별빛 무녀','오늘의 운세 · 기본 사주 · 타로 1장','무료운세 보러가기'],
      ja:['星光の巫女','今日の運勢 · 基本四柱推命 · タロット1枚','無料運勢を見に行く'],
      'zh-CN':['星光巫女','今日运势 · 基础八字 · 塔罗1张','查看免费运势'],
      'zh-TW':['星光巫女','今日運勢 · 基礎八字 · 塔羅1張','查看免費運勢'],
      es:['Vidente Estelar','Fortuna Diaria · Saju Básico · Tarot 1','Ver Lecturas Gratis'],
      pt:['Vidente Estelar','Sorte Diária · Saju Básico · Tarô 1','Ver Leituras Grátis'],
      fr:['Voyante Stellaire','Fortune du Jour · Saju · Tarot 1','Voir Lectures Gratuites'],
      de:['Sternenseherin','Tagesglück · Basis-Saju · 1 Tarotkarte','Gratis-Deutung öffnen'],
      th:['แม่หมอแสงดาว','ดวงรายวัน · ซาจูพื้นฐาน · ทาโรต์ 1 ใบ','ดูดวงฟรีตอนนี้'],
      vi:['Pháp Sư Ánh Sao','Vận May Ngày · Tứ Trụ Cơ Bản · Tarot 1','Xem Bói Miễn Phí'],
      id:['Peramal Bintang','Ramalan Hari Ini · Saju Dasar · Tarot 1','Lihat Ramalan Gratis']
    },
    tarot: {
      en:['Dark Moon Seer','78-Card Korean Fantasy Tarot','Go to Tarot'],
      ko:['흑월 점술사','흑월 78장 고유 타로 리딩','타로 보러가기'],
      ja:['黒月占術師','78枚オリジナルタロット鑑定','タロットを見に行く'],
      'zh-CN':['黑月占术师','78张原创塔罗解读','去抽塔罗'],
      'zh-TW':['黑月占術師','78張原創塔羅解讀','去抽塔羅'],
      es:['Vidente Luna Oscura','Tarot Fantástico de 78 Cartas','Ir al Tarot'],
      pt:['Vidente Lua Negra','Tarô de Fantasia 78 Cartas','Ir ao Tarô'],
      fr:['Oracle Lune Noire','Tarot Fantaisie 78 Cartes','Aller au Tarot'],
      de:['Dunkelmond-Seherin','78-Karten-Fantasie-Tarot','Zum Tarot'],
      th:['หมอดูจันทร์ทมิฬ','ไพ่ทาโรต์ 78 ใบฉบับเกาหลี','ไปดูไพ่ทาโรต์'],
      vi:['Nhà Tiên Tri Hắc Nguyệt','Tarot Huyền Ảo 78 Lá','Xem Tarot'],
      id:['Peramal Bulan Gelap','Tarot Fantasi 78 Kartu','Buka Tarot']
    },
    love: {
      en:['Moonlight Maiden','Love Luck · Romance · Emotional Flow','Explore Reading'],
      ko:['달빛 선녀','연애운 · 인연 · 설렘과 감정 흐름','연애운 보러가기'],
      ja:['月光仙女','恋愛運 · ご縁 · 気持ちの流れ','恋愛運を見に行く'],
      'zh-CN':['月光仙女','恋爱运 · 缘分 · 情感走向','查看恋爱运'],
      'zh-TW':['月光仙女','戀愛運 · 緣分 · 情感走向','查看戀愛運'],
      es:['Doncella Lunar','Amor · Romance · Flujo Emocional','Ver Amor'],
      pt:['Donzela Lunar','Amor · Romance · Fluxo Emocional','Ver Amor'],
      fr:['Fée Clair de Lune','Amour · Romance · Émotions','Voir Amour'],
      de:['Mondlicht-Fee','Liebesglück · Romantik · Gefühle','Liebe deuten'],
      th:['นางฟ้าแสงจันทร์','ดวงความรัก · คู่ครอง · อารมณ์','ดูดวงความรัก'],
      vi:['Tiên Nữ Ánh Trăng','Tình Duyên · Lãng Mạn · Cảm Xúc','Xem Tình Yêu'],
      id:['Peri Cahaya Bulan','Asmara · Jodoh · Aliran Perasaan','Lihat Asmara']
    },
    compat: {
      en:['Red Thread Maiden','Couple Match · Marriage · Harmony','Check Match'],
      ko:['붉은 실의 신녀','커플 궁합 · 결혼 궁합 · 인간관계','궁합 보러가기'],
      ja:['赤糸の神女','カップル相性 · 結婚相性 · 人間関係','相性を見に行く'],
      'zh-CN':['红线神女','情侣合盘 · 婚姻合盘 · 人际关系','查看合盘'],
      'zh-TW':['紅線神女','情侶合盤 · 婚姻合盤 · 人際關係','查看合盤'],
      es:['Guardián Hilo Rojo','Compatibilidad · Pareja · Armonía','Ver Compatibilidad'],
      pt:['Guardiã Fio Vermelho','Compatibilidade · Casamento · Harmonia','Ver Compatibilidade'],
      fr:['Gardienne Fil Rouge','Compatibilité · Couple · Harmonie','Voir Compatibilité'],
      de:['Hüterin Roter Faden','Partner-Match · Ehe · Harmonie','Partner-Check'],
      th:['เทพีด้ายแดง','ดวงสมพงศ์ · คู่รัก · ความสัมพันธ์','ดูดวงสมพงศ์'],
      vi:['Thần Nữ Chỉ Đỏ','Hợp Đôi · Hôn Nhân · Quan Hệ','Xem Hợp Đôi'],
      id:['Penjaga Benang Merah','Kecocokan · Pasangan · Harmoni','Cek Kecocokan']
    },
    reunion: {
      en:['Nine-Tail Fox','Reunion · Reconciliation · Reflection','Check Reunion'],
      ko:['천년 구미호','재회운 · 관계 회복 · 속마음 성찰','재회운 보러가기'],
      ja:['千年九尾狐','復縁運 · 関係修復 · 本音の見つめ直し','復縁運を見に行く'],
      'zh-CN':['千年九尾狐','复合运 · 关系修复 · 内心洞察','查看复合运'],
      'zh-TW':['千年九尾狐','復合運 · 關係修復 · 內心洞察','查看復合運'],
      es:['Zorro de Nueve Colas','Reencuentro · Reconciliación · Reflexión','Ver Reencuentro'],
      pt:['Raposa Nove Caudas','Reconciliação · Retorno · Reflexão','Ver Reconciliação'],
      fr:['Renard à Neuf Queues','Retrouvailles · Réconciliation · Réflexion','Voir Retrouvailles'],
      de:['Neunschwänziger Fuchs','Wiedersehen · Versöhnung · Rückblick','Wiedersehen'],
      th:['จิ้งจอกเก้าหาง','ดวงคืนดี · ฟื้นฟูความสัมพันธ์','ดูดวงคืนดี'],
      vi:['Cửu Vĩ Hồ','Tái Hợp · Hàn Gắn · Suy Ngẫm','Xem Tái Hợp'],
      id:['Rubah Ekor Sembilan','Balikan · Rekonsiliasi · Refleksi','Cek Balikan']
    },
    wealth: {
      en:['Golden Dragon King','Wealth Luck · Asset Flow · Prosperity','Explore Wealth'],
      ko:['황금 용왕','재물운 · 자산 흐름 · 금전 운세','재물운 보러가기'],
      ja:['黄金龍王','金運 · 資産の流れ · 財運鑑定','金運を見に行く'],
      'zh-CN':['黄金龙王','财运 · 资产流向 · 财富运势','查看财运'],
      'zh-TW':['黃金龍王','財運 · 資產流向 · 財富運勢','查看財運'],
      es:['Rey Dragón Dorado','Riqueza · Finanzas · Prosperidad','Ver Riqueza'],
      pt:['Rei Dragão Dourado','Riqueza · Finanças · Prosperidade','Ver Riqueza'],
      fr:['Roi Dragon d’Or','Richesse · Finances · Prospérité','Voir Richesse'],
      de:['Goldener Drachenkönig','Reichtum · Finanzen · Wohlstand','Finanzen deuten'],
      th:['ราชาพญามังกรทอง','ดวงการเงิน · ทรัพย์สิน · โชคลาภ','ดูดวงการเงิน'],
      vi:['Vua Rồng Vàng','Tài Lộc · Dòng Tiền · Thịnh Vượng','Xem Tài Lộc'],
      id:['Raja Naga Emas','Rezeki · Keuangan · Kemakmuran','Lihat Rezeki']
    },
    career: {
      en:['White Tiger Spirit','Career · Transition · Advancement','Explore Career'],
      ko:['백호 산신령','직업운 · 이직 · 시험 · 승진 흐름','직업운 보러가기'],
      ja:['白虎山神','仕事運 · 転職 · 試験 · 昇進','仕事運を見に行く'],
      'zh-CN':['白虎山神','事业运 · 跳槽 · 考试 · 晋升','查看职业运'],
      'zh-TW':['白虎山神','事業運 · 轉職 · 考試 · 晉升','查看職業運'],
      es:['Espíritu Tigre Blanco','Carrera · Cambio · Avance','Ver Carrera'],
      pt:['Espírito Tigre Branco','Carreira · Transição · Avanço','Ver Carreira'],
      fr:['Esprit Tigre Blanc','Carrière · Transition · Succès','Voir Carrière'],
      de:['Weißer Tigergeist','Karriere · Wechsel · Aufstieg','Karriere deuten'],
      th:['เทพพยัคฆ์ขาว','ดวงการงาน · ย้ายงาน · เลื่อนตำแหน่ง','ดูดวงการงาน'],
      vi:['Thần Hổ Trắng','Sự Nghiệp · Chuyển Việc · Thăng Tiến','Xem Sự Nghiệp'],
      id:['Pertapa Harimau Putih','Karier · Transisi · Kemajuan','Lihat Karier']
    },
    business: {
      en:['Golden Dragon King','Business · Growth · Strategy Flow','Explore Business'],
      ko:['황금 용왕','사업운 · 창업 · 협업 · 확장 흐름','사업운 보러가기'],
      ja:['黄金龍王','事業運 · 起業 · 協業 · 拡大','事業運を見に行く'],
      'zh-CN':['黄金龙王','商业运 · 创业 · 合作 · 拓展','查看事业运'],
      'zh-TW':['黃金龍王','商業運 · 創業 · 合作 · 拓展','查看事業運'],
      es:['Rey Dragón Dorado','Negocios · Crecimiento · Estrategia','Ver Negocios'],
      pt:['Rei Dragão Dourado','Negócios · Crescimento · Estratégia','Ver Negócios'],
      fr:['Roi Dragon d’Or','Affaires · Croissance · Stratégie','Voir Affaires'],
      de:['Goldener Drachenkönig','Business · Wachstum · Strategie','Business deuten'],
      th:['ราชาพญามังกรทอง','ดวงธุรกิจ · ขยายกิจการ · พันธมิตร','ดูดวงธุรกิจ'],
      vi:['Vua Rồng Vàng','Kinh Doanh · Mở Rộng · Chiến Lược','Xem Kinh Doanh'],
      id:['Raja Naga Emas','Bisnis · Pertumbuhan · Strategi','Lihat Bisnis']
    },
    newyear: {
      en:['Phoenix Queen','2027 New Year · Annual Outlook','2027 Outlook'],
      ko:['봉황 여왕','신년 운세 · 2027 연간 흐름','신년운세 보러가기'],
      ja:['鳳凰女王','新年運勢 · 2027年 年間運気','2027年運勢を見る'],
      'zh-CN':['凤凰女王','新年运势 · 2027年度走向','查看2027运势'],
      'zh-TW':['鳳凰女王','新年運勢 · 2027年度走向','查看2027運勢'],
      es:['Reina Fénix','Año Nuevo 2027 · Panorama Anual','Ver 2027'],
      pt:['Rainha Fênix','Ano Novo 2027 · Previsão Anual','Ver 2027'],
      fr:['Reine Phénix','Nouvel An 2027 · Prévisions','Voir 2027'],
      de:['Phönix-Königin','Neujahr 2027 · Jahresausblick','2027 ansehen'],
      th:['ราชินีหงส์ไฟ','ดวงปีใหม่ 2027 · ภาพรวมทั้งปี','ดูดวงปี 2027'],
      vi:['Nữ Hoàng Phượng Hoàng','Năm Mới 2027 · Tổng Quan','Xem 2027'],
      id:['Permaisuri Phoenix','Tahun Baru 2027 · Prediksi Tahunan','Lihat 2027']
    }
  };
  var __lastSingleCat = null;

  function openSingle(catId, chipEl) {
    __lastSingleCat = catId;
    window.KSD_LAST_CAT = catId || '';
    setTimeout(function () { if (typeof window.KSD_MOUNT_SAJU_AD === 'function') window.KSD_MOUNT_SAJU_AD(); }, 60);
    var cfg = ENABLED[catId];
    if (!cfg) return;
    var stage = document.getElementById('single-char-stage');
    if (!stage) {
      var car0 = document.getElementById('char-carousel');
      if (!car0 || !car0.parentNode) return;
      stage = document.createElement('div');
      stage.id = 'single-char-stage';
      car0.parentNode.insertBefore(stage, car0.nextSibling);
    }
    var lKey = curLang(); var pack = (STAGE_I18N[catId] && STAGE_I18N[catId][lKey]) || (STAGE_I18N[catId] && STAGE_I18N[catId].en); var ko = lKey === 'ko';
    stage.innerHTML = '';

    var art = document.createElement('article');
    art.className = 'char-card';
    art.style.cssText = 'width:100%;max-width:370px;min-height:470px;margin:0 auto;position:relative;border-radius:20px;overflow:hidden;background:#070912;box-shadow:0 16px 40px rgba(0,0,0,.6);border:1px solid ' + cfg.border + ';';

    var img = document.createElement('img');
    img.className = 'char-bg-art';
    img.src = cfg.img;
    img.alt = cfg.alt;
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 15%;';
    art.appendChild(img);

    var shade = document.createElement('div');
    shade.style.cssText = 'position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,9,18,.08) 0%,rgba(7,9,18,.78) 68%,rgba(7,9,18,.97) 100%);pointer-events:none;';
    art.appendChild(shade);

    var body = document.createElement('div');
    body.style.cssText = 'position:absolute;left:18px;right:18px;bottom:18px;z-index:2;';

    var h = document.createElement('h2');
    h.textContent = pack ? pack[0] : (ko ? cfg.ko : cfg.en);
    h.style.cssText = 'font-family:Hahmlet,serif;color:#F3E6C3;font-size:26px;margin:0 0 4px;text-shadow:0 2px 14px rgba(0,0,0,.9);';
    body.appendChild(h);

    var role = document.createElement('p');
    role.textContent = pack ? pack[1] : (ko ? cfg.roleKo : cfg.roleEn);
    role.style.cssText = 'color:#D6DCE8;font-size:13px;margin:0 0 12px;';
    body.appendChild(role);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = pack ? pack[2] : (ko ? cfg.ctaKo : cfg.ctaEn);
    btn.style.cssText = 'width:100%;padding:13px;border:none;border-radius:12px;background:linear-gradient(135deg,#F5C542,#C99E2C);color:#0B0D16;font-size:14px;font-weight:800;cursor:pointer;';
    btn.onclick = function (ev) {
      ev.stopPropagation();
      cfg.action();
    };
    body.appendChild(btn);
    art.appendChild(body);
    stage.appendChild(art);

    stage.style.setProperty('display', 'flex', 'important');
    stage.style.justifyContent = 'center';
    stage.style.padding = '8px 16px 12px';

    var car = document.getElementById('char-carousel');
    if (car) car.style.setProperty('display', 'none', 'important');
    var dots = document.getElementById('char-dots');
    if (dots) dots.style.setProperty('display', 'none', 'important');

    var strip = document.getElementById('cat-strip');
    if (strip) {
      Array.prototype.forEach.call(strip.children, function (ch) {
        ch.classList.toggle('on', ch === chipEl);
      });
    }
  }

  function resetHome() {
    __lastSingleCat = null;
    var stage = document.getElementById('single-char-stage');
    if (stage) { stage.style.setProperty('display', 'none', 'important'); stage.innerHTML = ''; }
    var car = document.getElementById('char-carousel');
    if (car) car.style.removeProperty('display');
    var dots = document.getElementById('char-dots');
    if (dots) dots.style.removeProperty('display');
  }

  var IDX_MAP = {
    0: 'free', 1: 'tarot', 2: 'love', 3: 'compat', 4: 'reunion',
    5: 'wealth', 6: 'career', 7: 'business', 8: 'newyear'
  };
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var chip = t.closest('#cat-strip .cat-chip, #cat-strip button');
    if (chip) {
      var strip = document.getElementById('cat-strip');
      var idx = strip ? Array.prototype.indexOf.call(strip.children, chip) : -1;
      var cid = chip.getAttribute('data-cat-id') || IDX_MAP[idx];
      if (cid && ENABLED[cid]) {
        ev.preventDefault();
        ev.stopPropagation();
        openSingle(cid, chip);
        return;
      }
    }
    if (t.closest('#dk-home, [data-tab="home"]')) {
      resetHome();
    }
  }, true);

  // === Bottom Recommendation Rails -> EXACT same handlers as Top Categories ===
  function openFortuneScroll(targetId) {
    if (typeof window.goTab === 'function') {
      window.goTab('fortune');
    } else {
      document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('on'); });
      var vf = document.getElementById('view-fortune');
      if (vf) vf.classList.add('on');
      document.querySelectorAll('.dock-btn').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-tab') === 'fortune');
      });
    }
    var tries = 0;
    var go = function () {
      var el = document.getElementById(targetId) || document.getElementById('ksd9-panel');
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      tries += 1;
      if (tries < 30) setTimeout(go, 50);
    };
    go();
  }

  function matchRailTarget(card) {
    var img = card.querySelector('img');
    var alt = ((img && img.getAttribute('alt')) || '').trim().toLowerCase();
    var rt = card.querySelector('.rt');
    var label = ((rt && rt.textContent) || '').trim().toLowerCase();
    var hay = alt + ' ' + label;

    if (hay.indexOf('lifetime') >= 0 || hay.indexOf('평생') >= 0) return 'lifetime';
    if (hay.indexOf('today energy') >= 0 || hay.indexOf('오늘의 기운') >= 0 || hay.indexOf('오늘의 운세') >= 0) return 'daily';
    if (hay.indexOf('tarot') >= 0 || hay.indexOf('타로') >= 0) return 'tarot';
    if (hay.indexOf('love') >= 0 || hay.indexOf('연애') >= 0) return 'love';
    if (hay.indexOf('couple') >= 0 || hay.indexOf('match') >= 0 || hay.indexOf('궁합') >= 0) return 'compat';
    if (hay.indexOf('reunion') >= 0 || hay.indexOf('재회') >= 0) return 'reunion';
    if (hay.indexOf('wealth') >= 0 || hay.indexOf('재물') >= 0) return 'wealth';
    if (hay.indexOf('business') >= 0 && hay.indexOf('career') < 0 || label === '사업운') return 'business';
    if (hay.indexOf('career') >= 0 || hay.indexOf('직장') >= 0 || hay.indexOf('직업') >= 0) return 'career';
    if (hay.indexOf('2027') >= 0 || hay.indexOf('신년') >= 0) return 'newyear';
    return null;
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var rcard = t.closest('#content-rails .rail-card');
    if (!rcard) return;
    var key = matchRailTarget(rcard);
    if (!key) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (key === 'daily') {
      openFortuneScroll('ksd9-daily-box');
      return;
    }
    if (key === 'lifetime') {
      openFortuneScroll('ksd9-panel');
      return;
    }
    if (ENABLED[key]) {
      var strip = document.getElementById('cat-strip');
      var chipEl = strip ? strip.querySelector('[data-cat-id="' + key + '"]') : null;
      openSingle(key, chipEl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, true);

  document.addEventListener('click', function (ev) {
    if (ev.target && ev.target.closest('#sheet-lang [data-lang], [data-lang]')) {
      setTimeout(function () {
        if (__lastSingleCat && ENABLED[__lastSingleCat]) {
          var strip = document.getElementById('cat-strip');
          var ch = strip ? strip.querySelector('[data-cat-id="' + __lastSingleCat + '"]') : null;
          openSingle(__lastSingleCat, ch);
        }
      }, 120);
    }
  });

  /* === Wire Premium Catalog cards inside #ksd9-panel to same character stage as Home === */
  var CAT_MAP = {
    lifetime: 'home', comprehensive: 'home',
    wealth: 'wealth', business: 'business',
    love: 'love', marriage: 'love',
    career: 'career', job: 'career',
    reunion: 'reunion',
    compat: 'compat', match: 'compat',
    daeun: 'home', decade: 'home',
    newyear: 'newyear', year2027: 'newyear',
    tarot: 'tarot'
  };
  document.addEventListener('click', function (ev) {
    var card = ev.target && ev.target.closest('#ksd9-panel [data-pid], #ksd9-catalog [data-pid], #ksd9-panel [data-prod], #ksd9-panel .ksd9-prod-card');
    if (!card) return;
    var pid = (card.getAttribute('data-pid') || card.getAttribute('data-prod') || '').toLowerCase();
    var txt = (card.textContent || '');
    var targetCat = CAT_MAP[pid] || '';
    if (!targetCat) {
      if (/평생|종합|Lifetime/i.test(txt)) targetCat = 'home';
      else if (/재물|사업|Wealth|Business/i.test(txt)) targetCat = 'wealth';
      else if (/연애|결혼|Love|Marriage/i.test(txt)) targetCat = 'love';
      else if (/직업|진로|Career/i.test(txt)) targetCat = 'career';
      else if (/재회|Reunion/i.test(txt)) targetCat = 'reunion';
      else if (/궁합|Match|Compat/i.test(txt)) targetCat = 'compat';
      else if (/신년|2027|New Year/i.test(txt)) targetCat = 'newyear';
      else if (/타로|Tarot/i.test(txt)) targetCat = 'tarot';
    }
    if (!targetCat) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (window.goTab) window.goTab('home');
    setTimeout(function () {
      var chip = document.querySelector('#cat-strip button[data-cat="' + targetCat + '"]');
      if (chip) chip.click();
    }, 60);
  }, true);

})();
