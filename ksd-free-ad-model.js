window.KSD_ADMOB_CONFIG = {
  publisherId: 'pub-3997223351241053',
  android: {
    appId: 'ca-app-pub-3997223351241053~3859523689',
    banner: 'ca-app-pub-3997223351241053/5057055287',
    rewarded: 'ca-app-pub-3997223351241053/3743973617'
  },
  ios: {
    appId: 'ca-app-pub-3997223351241053~2729917029',
    banner: 'ca-app-pub-3997223351241053/4981033664',
    rewarded: 'ca-app-pub-3997223351241053/3667951995'
  }
};


  try { localStorage.removeItem('ksd_saju_ad_v1'); localStorage.removeItem('ksd_compat_ad_v1'); localStorage.removeItem('ksd_saved_saju_v1'); localStorage.removeItem('ksd_last_full_saju_html'); } catch (e) {}
/* K-SAJU DESTINY — Free + Ad-Supported Business Model Module v1.0.0
 * - Disables IAP / subscriptions / live paid AI API calls (preserves all backup code untouched!)
 * - Replaces bottom tab 'AI Chat' with 'Tarot' (홈 / 운세 / 타로 / 궁합 / 보관함) across 12 languages
 * - Replaces all price labels with '광고 보고 무료 이용' (12 languages)
 * - Adds ONE subtle Banner Ad placeholder at bottom of Daily Fortune (AdMob TEST ID)
 * - Rewarded Ad verification gate (TEST MODE — never fakes live AdMob!) with Retry + Vault No-Ad Reopen
 */
(function () {
  'use strict';

  window.KSD_FREE_AD_MODEL = true;
  window.KSD_LIVE_PAYMENTS_ENABLED = false;
  window.KSD_LIVE_AI_CONNECTED = false;
  window.KSD_FORCE_INTERSTITIAL = false;
  window.KSD_ADMOB_TEST_IDS = {
    mode: 'TEST_ONLY_NOT_LIVE',
    iosBanner: 'ca-app-pub-3997223351241053/4981033664',
    iosRewarded: 'ca-app-pub-3997223351241053/3667951995'
  };

  var I18N = {
    en: { tarot:'Tarot', watchAd:'Watch Ad for Free', free:'Free', unlocked:'Saved · No Ad', banner:'AdMob Test Banner · Free Service', modalTitle:'Rewarded Ad (Test Mode)', modalBody:'In the live iOS app, the full reading unlocks after one verified AdMob rewarded ad finishes.', simOk:'Complete Test Ad & Unlock', simFail:'Simulate Ad Load Error', retry:'Ad failed to load. Please try again.', close:'Close' },
    ko: { tarot:'타로', watchAd:'광고 보고 무료 이용', free:'무료', unlocked:'무료 이용', banner:'AdMob 테스트 배너 · 전면 무료 서비스', modalTitle:'보상형 광고 (테스트 모드)', modalBody:'실제 iOS 앱 출시 후에는 AdMob 보상형 광고 1회 시청 완료 검증 시 전체 결과가 무료로 열립니다.', simOk:'테스트 광고 시청 완료 · 열기', simFail:'광고 실패 테스트', retry:'광고를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.', close:'닫기' },
    ja: { tarot:'タロット', watchAd:'広告を見て無料', free:'無料', unlocked:'保存済み・広告なし', banner:'AdMob テストバナー・完全無料', modalTitle:'リワード広告（テスト）', modalBody:'本番iOSアプリではAdMob動画広告1回の視聴完了後に全文が無料で開きます。', simOk:'テスト視聴完了・開く', simFail:'読み込み失敗テスト', retry:'広告を読み込めませんでした。もう一度お試しください。', close:'閉じる' },
    'zh-CN': { tarot:'塔罗', watchAd:'看广告免费用', free:'免费', unlocked:'已保存·免广告', banner:'AdMob 测试横幅 · 全面免费', modalTitle:'激励广告（测试模式）', modalBody:'正式iOS版在完整观看1次AdMob激励广告后免费解锁全文。', simOk:'完成测试广告并解锁', simFail:'模拟加载失败', retry:'广告加载失败，请重试。', close:'关闭' },
    'zh-TW': { tarot:'塔羅', watchAd:'看廣告免費看', free:'免費', unlocked:'已儲存·免廣告', banner:'AdMob 測試橫幅 · 全面免費', modalTitle:'獎勵廣告（測試模式）', modalBody:'正式iOS版於完整觀看1次AdMob獎勵廣告後免費解鎖全文。', simOk:'完成測試廣告並解鎖', simFail:'模擬載入失敗', retry:'廣告載入失敗，請重試。', close:'關閉' },
    es: { tarot:'Tarot', watchAd:'Ver anuncio gratis', free:'Gratis', unlocked:'Guardado · Sin pub', banner:'Banner de prueba AdMob · Gratis', modalTitle:'Anuncio con recompensa (Prueba)', modalBody:'En la app iOS real se desbloquea tras completar 1 anuncio de AdMob.', simOk:'Completar prueba y abrir', simFail:'Simular error', retry:'No se pudo cargar el anuncio. Inténtalo de nuevo.', close:'Cerrar' },
    pt: { tarot:'Tarô', watchAd:'Ver anúncio grátis', free:'Grátis', unlocked:'Salvo · Sem anúncio', banner:'Banner de teste AdMob · Grátis', modalTitle:'Anúncio premiado (Teste)', modalBody:'No app iOS real, o resultado abre após concluir 1 anúncio da AdMob.', simOk:'Concluir teste e abrir', simFail:'Simular erro', retry:'Falha ao carregar o anúncio. Tente novamente.', close:'Fechar' },
    fr: { tarot:'Tarot', watchAd:'Voir pub gratuit', free:'Gratuit', unlocked:'Enregistré · Sans pub', banner:'Bannière test AdMob · Gratuit', modalTitle:'Pub récompensée (Test)', modalBody:'Sur l’app iOS finale, la lecture s’ouvre après 1 pub AdMob terminée.', simOk:'Terminer le test et ouvrir', simFail:'Simuler échec', retry:'Échec du chargement. Veuillez réessayer.', close:'Fermer' },
    de: { tarot:'Tarot', watchAd:'Werbung · Gratis', free:'Gratis', unlocked:'Gespeichert · Werbefrei', banner:'AdMob-Testbanner · Gratis', modalTitle:'Belohnte Anzeige (Test)', modalBody:'In der echten iOS-App wird nach 1 AdMob-Werbung alles kostenlos geöffnet.', simOk:'Test abschließen & öffnen', simFail:'Fehler simulieren', retry:'Anzeige konnte nicht geladen werden. Bitte erneut versuchen.', close:'Schließen' },
    th: { tarot:'ไพ่ทาโรต์', watchAd:'ดูโฆษณาฟรี', free:'ฟรี', unlocked:'บันทึกแล้ว · ไม่มีโฆษณา', banner:'แบนเนอร์ทดสอบ AdMob · ฟรี', modalTitle:'โฆษณารับรางวัล (ทดสอบ)', modalBody:'ในแอป iOS จริงจะปลดล็อกฟรีหลังดูโฆษณา AdMob ครบ 1 ครั้ง', simOk:'ดูทดสอบเสร็จและเปิด', simFail:'จำลองโหลดล้มเหลว', retry:'โหลดโฆษณาไม่สำเร็จ กรุณาลองอีกครั้ง', close:'ปิด' },
    vi: { tarot:'Tarot', watchAd:'Xem QC miễn phí', free:'Miễn phí', unlocked:'Đã lưu · Không QC', banner:'Banner thử nghiệm AdMob · Miễn phí', modalTitle:'Quảng cáo tặng thưởng (Thử)', modalBody:'Trên bản iOS thật, mở khóa miễn phí sau khi xem xong 1 quảng cáo AdMob.', simOk:'Hoàn tất thử & mở', simFail:'Giả lập lỗi', retry:'Không tải được quảng cáo. Vui lòng thử lại.', close:'Đóng' },
    id: { tarot:'Tarot', watchAd:'Tonton iklan gratis', free:'Gratis', unlocked:'Tersimpan · Tanpa iklan', banner:'Banner uji AdMob · Gratis', modalTitle:'Iklan berhadiah (Mode Uji)', modalBody:'Di aplikasi iOS asli, hasil terbuka gratis setelah 1 iklan AdMob selesai.', simOk:'Selesaikan uji & buka', simFail:'Simulasi gagal', retry:'Gagal memuat iklan. Silakan coba lagi.', close:'Tutup' }
  };

  function lang() { return localStorage.getItem('ksd2_lang') || localStorage.getItem('ksd_lang') || 'ko'; }
  function t() { return I18N[lang()] || I18N.en; }

  // Persistent vault unlock map (saved readings reopen with NO ad!)
  function getUnlocked() {
    try { return JSON.parse(localStorage.getItem('ksd_unlocked_v1') || '{}') || {}; } catch (e) { return {}; }
  }
  function markUnlocked(key) {
    if (!key) return;
    var u = getUnlocked();
    u[key] = Date.now();
    try { localStorage.setItem('ksd_unlocked_v1', JSON.stringify(u)); } catch (e) {}
  }
  window.KSD_IS_UNLOCKED = function (key) { return !!getUnlocked()[key]; };

  // Inject clean styles to hide all commerce/price/AI-chat surfaces
  var css = document.createElement('style');
  css.textContent =
    '#ksd-commerce-box, #ksd-sub-box, .ksd-price-badge, .ksd-buy-btn { display: none !important; }' +
    '#ksd-banner-slot { margin: 14px 0 6px; padding: 10px 12px; border-radius: 10px; border: 1px dashed rgba(232,213,163,.35); background: rgba(12,18,36,.75); color: #9CA3AF; font-size: 11px; text-align: center; letter-spacing: .2px; }' +
    '#ksd-ad-modal { position: fixed; inset: 0; z-index: 99999; display: none; align-items: center; justify-content: center; background: rgba(4,6,14,.84); padding: 20px; }' +
    '#ksd-ad-modal.on { display: flex; }' +
    '#ksd-ad-card { width: 100%; max-width: 360px; background: #141724; border: 1px solid rgba(245,197,66,.45); border-radius: 18px; padding: 20px; color: #F8FAFC; }' +
    '#ksd-ad-card h4 { margin: 0 0 8px; color: #F5C542; font-size: 16px; }' +
    '#ksd-ad-card p { margin: 0 0 14px; font-size: 13px; line-height: 1.5; color: #CBD5E1; }' +
    '.ksd-ad-btn { width: 100%; min-height: 44px; border-radius: 12px; border: 0; font-size: 14px; font-weight: 800; cursor: pointer; margin-top: 8px; }' +
    '.ksd-ad-btn.pri { background: linear-gradient(135deg,#F5C542,#D4AF37); color: #070912; }' +
    '.ksd-ad-btn.sec { background: #0B0E18; color: #E8D5A3; border: 1px solid rgba(232,213,163,.35); }';
  document.head.appendChild(css);

  // Rewarded ad verification modal (TEST MODE only!)
  window.KSD_WATCH_REWARDED_AD = function (itemKey, onVerified) {
    if (itemKey && window.KSD_IS_UNLOCKED(itemKey)) {
      if (typeof onVerified === 'function') onVerified(true);
      return;
    }
    var u = t();
    var m = document.getElementById('ksd-ad-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'ksd-ad-modal';
      m.innerHTML = '<div id="ksd-ad-card"><h4 id="ksd-ad-t"></h4><p id="ksd-ad-b"></p><div id="ksd-ad-err" style="display:none;color:#FCA5A5;font-size:12.5px;margin-bottom:8px"></div><button type="button" class="ksd-ad-btn pri" id="ksd-ad-ok"></button><button type="button" class="ksd-ad-btn sec" id="ksd-ad-fail"></button><button type="button" class="ksd-ad-btn sec" id="ksd-ad-cls"></button></div>';
      document.body.appendChild(m);
    }
    m.querySelector('#ksd-ad-t').textContent = u.modalTitle;
    m.querySelector('#ksd-ad-b').textContent = u.modalBody + ' (ID: ' + window.KSD_ADMOB_TEST_IDS.iosRewarded + ')';
    var errEl = m.querySelector('#ksd-ad-err');
    errEl.style.display = 'none';
    m.querySelector('#ksd-ad-ok').textContent = u.simOk;
    m.querySelector('#ksd-ad-fail').textContent = u.simFail;
    m.querySelector('#ksd-ad-cls').textContent = u.close;
    m.classList.add('on');

    m.querySelector('#ksd-ad-ok').onclick = function () {
      markUnlocked(itemKey);
      m.classList.remove('on');
      applyFreeAdLabels();
      if (typeof onVerified === 'function') onVerified(true);
    };
    m.querySelector('#ksd-ad-fail').onclick = function () {
      errEl.textContent = u.retry;
      errEl.style.display = 'block';
    };
    m.querySelector('#ksd-ad-cls').onclick = function () {
      m.classList.remove('on');
    };
  };


  var HUB_ITEMS = [
    { id:'tarot',    labels:{ en:'Tarot', ko:'타로', ja:'タロット', 'zh-CN':'塔罗', 'zh-TW':'塔羅', es:'Tarot', pt:'Tarô', fr:'Tarot', de:'Tarot', th:'ไพ่ทาโรต์', vi:'Tarot', id:'Tarot' } },
    { id:'love',     labels:{ en:'Love', ko:'연애', ja:'恋愛', 'zh-CN':'恋爱', 'zh-TW':'戀愛', es:'Amor', pt:'Amor', fr:'Amour', de:'Liebe', th:'ความรัก', vi:'Tình yêu', id:'Cinta' } },
    { id:'compat',   labels:{ en:'Match', ko:'궁합', ja:'相性', 'zh-CN':'合盘', 'zh-TW':'合盤', es:'Pareja', pt:'Casal', fr:'Couple', de:'Partner', th:'ดวงคู่', vi:'Hợp đôi', id:'Cocok' } },
    { id:'reunion',  labels:{ en:'Reunion', ko:'재회', ja:'復縁', 'zh-CN':'复合', 'zh-TW':'復合', es:'Reencuentro', pt:'Reencontro', fr:'Retrouvailles', de:'Neustart', th:'คืนดี', vi:'Quay lại', id:'Balikan' } },
    { id:'wealth',   labels:{ en:'Wealth', ko:'재물', ja:'金運', 'zh-CN':'财运', 'zh-TW':'財運', es:'Dinero', pt:'Dinheiro', fr:'Argent', de:'Geld', th:'การเงิน', vi:'Tài lộc', id:'Rezeki' } },
    { id:'career',   labels:{ en:'Career', ko:'직업', ja:'仕事', 'zh-CN':'事业', 'zh-TW':'事業', es:'Carrera', pt:'Carreira', fr:'Carrière', de:'Karriere', th:'การงาน', vi:'Sự nghiệp', id:'Karier' } },
    { id:'business', labels:{ en:'Business', ko:'사업', ja:'事業', 'zh-CN':'创业', 'zh-TW':'創業', es:'Negocios', pt:'Negócios', fr:'Affaires', de:'Geschäft', th:'ธุรกิจ', vi:'Kinh doanh', id:'Bisnis' } },
    { id:'newyear',  labels:{ en:'New Year', ko:'신년', ja:'新年', 'zh-CN':'新年', 'zh-TW':'新年', es:'Año Nuevo', pt:'Ano Novo', fr:'Nouvel An', de:'Neujahr', th:'ปีใหม่', vi:'Năm mới', id:'Tahun Baru' } }
  ];

  function renderAllCatsHub() {
    // Hide any lingering top 'free' chip just in case
    var freeBtn = document.querySelector('#cat-strip button[data-cat="free"]');
    if (freeBtn) freeBtn.style.display = 'none';

    var vf = document.getElementById('view-fortune');
    if (!vf) return;
    var hub = document.getElementById('ksd-all-cats-hub');
    if (!hub) {
      hub = document.createElement('div');
      hub.id = 'ksd-all-cats-hub';
      vf.insertBefore(hub, vf.firstChild);
    }
    var u = t();
    var l = lang();
    hub.innerHTML = HUB_ITEMS.map(function (it) {
      var nm = it.labels[l] || it.labels.en;
      return '<button type="button" class="ksd-hub-card" data-hub-cat="' + it.id + '">' +
        '<span class="ksd-hub-title">' + nm + '</span>' +
        '<span class="ksd-hub-sub">' + u.watchAd + '</span>' +
      '</button>';
    }).join('');
    hub.querySelectorAll('[data-hub-cat]').forEach(function (btn) {
      btn.onclick = function () {
        var cid = btn.getAttribute('data-hub-cat');
        if (cid === 'tarot' && typeof window.openDedicatedTarot === 'function') {
          window.openDedicatedTarot();
          return;
        }
        if (typeof window.goTab === 'function') window.goTab('home');
        setTimeout(function () {
          var cb = document.querySelector('#cat-strip button[data-cat="' + cid + '"]');
          if (cb) cb.click();
        }, 60);
      };
    });
  }


  var CTA_I18N = {
    en:      { note:'Watch 1 short ad to unlock the full reading for free.', btn:'Watch Ad & View Full Reading' },
    ko:      { note:'광고 1회 시청 후 전체 풀이를 무료로 확인하세요.', btn:'광고 보고 무료 풀이 보기' },
    ja:      { note:'短い広告を1回見ると全文を無料で確認できます。', btn:'広告を見て無料鑑定を見る' },
    'zh-CN': { note:'观看1次广告即可免费查看完整解读。', btn:'看广告免费看完整解读' },
    'zh-TW': { note:'觀看1次廣告即可免費查看完整解讀。', btn:'看廣告免費看完整解讀' },
    es:      { note:'Mira 1 anuncio corto para ver la lectura completa gratis.', btn:'Ver anuncio y lectura gratis' },
    pt:      { note:'Assista a 1 anúncio curto para ver a leitura completa grátis.', btn:'Ver anúncio e leitura grátis' },
    fr:      { note:'Regardez 1 courte pub pour débloquer la lecture gratuite.', btn:'Voir pub et lecture gratuite' },
    de:      { note:'Sieh dir 1 kurze Werbung an, um die volle Analyse gratis zu sehen.', btn:'Werbung & volle Analyse gratis' },
    th:      { note:'ดูโฆษณา 1 ครั้งเพื่อเปิดคำทำนายเต็มฟรี', btn:'ดูโฆษณาเพื่อดูคำทำนายฟรี' },
    vi:      { note:'Xem 1 quảng cáo ngắn để mở toàn bộ luận giải miễn phí.', btn:'Xem QC & mở luận giải miễn phí' },
    id:      { note:'Tonton 1 iklan singkat untuk membuka hasil lengkap gratis.', btn:'Tonton Iklan & Lihat Hasil Gratis' }
  };

  function syncUnifiedAdCtas() {
    var c = CTA_I18N[lang()] || CTA_I18N.en;
    // Apply to Easy Saju (#ksd-ef-btn) & Easy Compat (#ksd-efc-btn) primary gold buttons
    ['ksd-ef-btn', 'ksd-efc-btn'].forEach(function (bid) {
      var btn = document.getElementById(bid);
      if (!btn) return;
      btn.textContent = c.btn;
      var nid = bid + '-ad-note';
      var note = document.getElementById(nid);
      if (!note) {
        note = document.createElement('div');
        note.id = nid;
        note.style.cssText = 'font-size:12.5px;color:#E8D5A3;text-align:center;line-height:1.45;margin:8px 0 8px;font-weight:600;';
        btn.parentNode.insertBefore(note, btn);
      }
      note.textContent = c.note;
    });
    // Also add unified notice under Tarot spread controls (#ksd-t78-panel) for 3/5/7/10-card readings
    var tp = document.getElementById('ksd-t78-panel');
    if (tp) {
      var tn = document.getElementById('ksd-t78-ad-note');
      if (!tn) {
        tn = document.createElement('div');
        tn.id = 'ksd-t78-ad-note';
        tn.style.cssText = 'font-size:12px;color:#E8D5A3;text-align:center;line-height:1.45;margin:10px 0 4px;font-weight:600;';
        var drawBtn = document.getElementById('t78-draw-btn');
        var row = drawBtn && drawBtn.parentNode;
        if (row && row.parentNode) row.parentNode.insertBefore(tn, row);
        else if (drawBtn && drawBtn.parentNode) drawBtn.parentNode.insertBefore(tn, drawBtn);
      }
      if (tn) {
        tn.textContent = c.note;
        tn.style.cssText = 'display:block;width:100%;font-size:12.5px;color:#E8D5A3;text-align:center;line-height:1.45;margin:10px 0 8px;font-weight:600;word-break:keep-all;';
        var dRow = document.getElementById('t78-draw-btn') && document.getElementById('t78-draw-btn').parentNode;
        if (dRow && tn.parentNode === dRow && dRow.parentNode) dRow.parentNode.insertBefore(tn, dRow);
      }
      var dbtn = document.getElementById('t78-draw-btn');
      if (dbtn && !/[0-9]장|카드|Card/.test(dbtn.textContent)) dbtn.textContent = c.btn;
    }
  }

  // Gate Easy Saju & Compat submit button clicks through Rewarded Ad (TEST MODE) ONCE per form run!
  document.addEventListener('click', function (ev) {
    var sb = ev.target && ev.target.closest('#ksd-ef-btn, #ksd-efc-btn');
    if (!sb || ev.__ksdUnifiedAdOk) return;
    var key = 'form:' + sb.id;
    ev.preventDefault();
    ev.stopPropagation();
    window.KSD_WATCH_REWARDED_AD(key, function () {
      var synth = new MouseEvent('click', { bubbles: true, cancelable: true });
      synth.__ksdUnifiedAdOk = true;
      sb.dispatchEvent(synth);
    });
  }, true);


  // === TAROT SPREAD MULTI-AD COUNTER (1·3 free, 5:1, 7:2, 10:3) ===
  var TAROT_AD_REQ = { 1: 1, 3: 1, 5: 1, 7: 1, 10: 1 };
  var TAROT_AD_I18N = {
    en:      { free:'Free — no ad required.', need:'Watch {n} short ads to unlock the full reading for free.', watch:'Watch Ad ({d}/{n})', ready:'Unlocked! Tap to draw cards.' },
    ko:      { free:'광고 없이 무료로 이용하실 수 있습니다.', need:'광고 {n}회 시청 후 전체 풀이를 무료로 확인하세요.', watch:'광고 시청하기 ({d}/{n})', ready:'시청 완료! 카드를 뽑아 주세요.' },
    ja:      { free:'広告なしで無料でご利用いただけます。', need:'広告を{n}回視聴すると全文を無料で確認できます。', watch:'広告を見る ({d}/{n})', ready:'視聴完了！カードを引いてください。' },
    'zh-CN': { free:'无需广告，免费体验。', need:'观看{n}次广告后即可免费查看完整解读。', watch:'观看广告 ({d}/{n})', ready:'已完成！请抽取塔罗牌。' },
    'zh-TW': { free:'無需廣告，免費體驗。', need:'觀看{n}次廣告後即可免費查看完整解讀。', watch:'觀看廣告 ({d}/{n})', ready:'已完成！請抽取塔羅牌。' },
    es:      { free:'Gratis, sin anuncios.', need:'Mira {n} anuncios cortos para ver la lectura gratis.', watch:'Ver anuncio ({d}/{n})', ready:'¡Listo! Roba tus cartas.' },
    pt:      { free:'Grátis, sem anúncios.', need:'Assista a {n} anúncios curtos para ver a leitura grátis.', watch:'Ver anúncio ({d}/{n})', ready:'Pronto! Retire suas cartas.' },
    fr:      { free:'Gratuit, sans publicité.', need:'Regardez {n} pubs pour débloquer la lecture gratuite.', watch:'Voir une pub ({d}/{n})', ready:'Prêt ! Tirez vos cartes.' },
    de:      { free:'Kostenlos, ohne Werbung.', need:'Sieh dir {n} kurze Anzeigen für die volle Deutung an.', watch:'Werbung ansehen ({d}/{n})', ready:'Fertig! Ziehe deine Karten.' },
    th:      { free:'ฟรี ไม่มีโฆษณา', need:'ดูโฆษณา {n} ครั้งเพื่อเปิดคำทำนายเต็มฟรี', watch:'ดูโฆษณา ({d}/{n})', ready:'เสร็จแล้ว! แตะเพื่อจับไพ่' },
    vi:      { free:'Miễn phí, không quảng cáo.', need:'Xem {n} quảng cáo để mở toàn bộ luận giải miễn phí.', watch:'Xem quảng cáo ({d}/{n})', ready:'Hoàn tất! Hãy rút bài.' },
    id:      { free:'Gratis, tanpa iklan.', need:'Tonton {n} iklan singkat untuk membuka hasil lengkap gratis.', watch:'Tonton Iklan ({d}/{n})', ready:'Selesai! Ambil kartumu.' }
  };

  function getTarotAdProgress() {
    try { return JSON.parse(localStorage.getItem('ksd_tarot_ad_prog_v1') || '{}') || {}; } catch (e) { return {}; }
  }
  function setTarotAdProgress(n, count) {
    var p = getTarotAdProgress();
    p[String(n)] = count;
    try { localStorage.setItem('ksd_tarot_ad_prog_v1', JSON.stringify(p)); } catch (e) {}
  }
  function getSelectedTarotCount() {
    var onBtn = document.querySelector('#ksd-t78-panel .t78-spread-btn.on');
    if (onBtn) {
      var m = (onBtn.getAttribute('data-tn') || onBtn.textContent || '').match(/\b(10|7|5|3)\b/);
      if (m) return parseInt(m[1], 10);
    }
    var db = document.getElementById('t78-draw-btn');
    if (db) {
      var m2 = (db.textContent || '').match(/\((\d+)/);
      if (m2) return parseInt(m2[1], 10);
    }
    return 3;
  }

  function syncTarotMultiAdUI() {
    var tp = document.getElementById('ksd-t78-panel');
    var drawBtn = document.getElementById('t78-draw-btn');
    if (!tp || !drawBtn) return;

    var count = getSelectedTarotCount();
    var req = (TAROT_AD_REQ[count] !== undefined) ? TAROT_AD_REQ[count] : 0;
    var prog = getTarotAdProgress();
    var done = Math.min(req, parseInt(prog[String(count)] || 0, 10));
    var tx = TAROT_AD_I18N[lang()] || TAROT_AD_I18N.en;

    var row = drawBtn.parentNode;
    var note = document.getElementById('ksd-t78-ad-note');
    if (!note) {
      note = document.createElement('div');
      note.id = 'ksd-t78-ad-note';
      if (row && row.parentNode) row.parentNode.insertBefore(note, row);
    }
    note.style.cssText = 'display:block;width:100%;font-size:12.5px;color:#E8D5A3;text-align:center;line-height:1.45;margin:10px 0 8px;font-weight:600;word-break:keep-all;';

    var watchBtn = document.getElementById('ksd-t78-watch-ad-btn');
    if (!watchBtn) {
      watchBtn = document.createElement('button');
      watchBtn.id = 'ksd-t78-watch-ad-btn';
      watchBtn.type = 'button';
      watchBtn.style.cssText = 'display:none;width:100%;min-height:46px;margin:0 0 10px;border-radius:12px;border:0;background:linear-gradient(135deg,#F5C542,#D4AF37);color:#070912;font-size:14.5px;font-weight:800;cursor:pointer;';
      if (row && row.parentNode) row.parentNode.insertBefore(watchBtn, row);
    }

    if (req === 0) {
      note.textContent = tx.free;
      watchBtn.style.display = 'none';
      drawBtn.disabled = false;
      drawBtn.style.opacity = '1';
    } else if (done < req) {
      note.textContent = tx.need.replace('{n}', String(req)) + '  [' + done + '/' + req + ']';
      watchBtn.style.display = 'block';
      watchBtn.textContent = tx.watch.replace('{d}', String(done)).replace('{n}', String(req));
      drawBtn.disabled = true;
      drawBtn.style.opacity = '0.45';
      watchBtn.onclick = function () {
        var curCount = getSelectedTarotCount();
        var curReq = TAROT_AD_REQ[curCount] || 0;
        var curDone = Math.min(curReq, parseInt(getTarotAdProgress()[String(curCount)] || 0, 10));
        // NOTE: passing null key so each view increments ONLY on verified completion; failure leaves curDone untouched!
        window.KSD_WATCH_REWARDED_AD(null, function () {
          setTarotAdProgress(curCount, Math.min(curReq, curDone + 1));
          translateTarotScreen();
    ensureFullSajuConcernAndAdBlock();
    ensureCompatConcernAndAdBlock();
    syncTarotMultiAdUI();
        });
      };
    } else {
      note.textContent = tx.ready + '  [' + req + '/' + req + ']';
      watchBtn.style.display = 'none';
      drawBtn.disabled = false;
      drawBtn.style.opacity = '1';
    }
  }

  document.addEventListener('click', function (ev) {
    if (ev.target && ev.target.closest('#ksd-t78-panel button')) {
      setTimeout(function(){ translateTarotScreen(); syncTarotMultiAdUI(); }, 40);
      setTimeout(function(){ translateTarotScreen(); syncTarotMultiAdUI(); }, 160);
    }
  });


  // === ALWAYS-VISIBLE TAROT QUESTION INPUT INSIDE #ksd-t78-panel ===
  var TQ_I18N = {
    en:      { lbl:'What is on your mind?', ph:'e.g. Will I get the job? How do they feel about me?' },
    ko:      { lbl:'무엇이 궁금하신가요?', ph:'예: 그 사람의 속마음이 궁금해요 / 올해 이직해도 될까요?' },
    ja:      { lbl:'今、気になることは？', ph:'例：あの人の本音が知りたい／転職してもいい？' },
    'zh-CN': { lbl:'你想问什么？', ph:'例：对方心里怎么想？／今年适合跳槽吗？' },
    'zh-TW': { lbl:'你想問什麼？', ph:'例：對方心裡怎麼想？／今年適合轉職嗎？' },
    es:      { lbl:'¿Qué te preocupa?', ph:'Ej: ¿Qué siente por mí? / ¿Debo cambiar de trabajo?' },
    pt:      { lbl:'O que você quer saber?', ph:'Ex: O que essa pessoa sente? / Devo mudar de emprego?' },
    fr:      { lbl:'Quelle est votre question ?', ph:'Ex : Que ressent cette personne ? / Changer de travail ?' },
    de:      { lbl:'Was beschäftigt dich?', ph:'z. B. Was fühlt diese Person? / Soll ich den Job wechseln?' },
    th:      { lbl:'คุณอยากรู้อะไร?', ph:'เช่น เขารู้สึกอย่างไร / ปีนี้ควรย้ายงานไหม' },
    vi:      { lbl:'Bạn đang băn khoăn điều gì?', ph:'VD: Người ấy nghĩ gì? / Năm nay có nên đổi việc?' },
    id:      { lbl:'Apa yang ingin kamu tanyakan?', ph:'Contoh: Bagaimana perasaannya? / Cocok pindah kerja?' }
  };

  function ensureTarotQuestionBox() {
    var tp = document.getElementById('ksd-t78-panel');
    if (!tp) return;
    var tx = TQ_I18N[lang()] || TQ_I18N.en;
    var box = document.getElementById('ksd-t78-q-wrap');
    if (!box) {
      box = document.createElement('div');
      box.id = 'ksd-t78-q-wrap';
      box.style.cssText = 'display:block!important;width:100%;margin:10px 0 12px;box-sizing:border-box;';
      box.innerHTML =
        '<label id="ksd-t78-q-lbl" for="ksd-t78-q-input" style="display:block;font-size:15px;font-weight:800;color:#F5C542;margin-bottom:6px;"></label>' +
        '<textarea id="ksd-t78-q-input" rows="3" style="display:block!important;width:100%;min-height:92px;box-sizing:border-box;border-radius:12px;border:1.5px solid rgba(245,197,66,.55);background:#070912;color:#F8FAFC;font-size:16px;line-height:1.45;padding:12px;resize:none;outline:none;"></textarea>';
      // Insert right before spread button row (or right after panel subtitle)
      var anchor = tp.querySelector('#t78-spread-row, .t78-spreads, button[data-spread]');
      if (anchor && anchor.parentNode === tp) tp.insertBefore(box, anchor);
      else if (anchor && anchor.parentNode && anchor.parentNode.parentNode === tp) tp.insertBefore(box, anchor.parentNode);
      else {
        var firstBtns = tp.querySelector('div:nth-of-type(2)');
        if (firstBtns) tp.insertBefore(box, firstBtns);
        else tp.appendChild(box);
      }
      var ta = box.querySelector('#ksd-t78-q-input');
      try { ta.value = localStorage.getItem('ksd_tarot_q') || ''; } catch (e) {}
      ta.addEventListener('input', function () {
        try { localStorage.setItem('ksd_tarot_q', ta.value); } catch (e) {}
        var other = document.getElementById('ksd-tl-q');
        if (other && other.value !== ta.value) other.value = ta.value;
      });
    }
    var lbl = box.querySelector('#ksd-t78-q-lbl');
    var taEl = box.querySelector('#ksd-t78-q-input');
    if (lbl) lbl.textContent = tx.lbl;
    if (taEl) taEl.placeholder = tx.ph;
  }


  // === FULL SAJU CONCERN BOX + 2-AD GATE (0/1 -> 1/1 -> 1/1) + VAULT SAVE (NO AD REOPEN) ===
  var SF_I18N = {
    en:      { lbl:'What is on your mind? (Required)', ph:'e.g. Career move, love timing, money flow this year...', note:'Watch 1 short ad to unlock your full Saju reading for free.', watch:'Watch 1 Ad & View Full Reading', openFree:'View Full Reading', concernHead:'Custom Guidance for Your Question', savedTag:'Saved to Library — reopen anytime without ads.' },
    ko:      { lbl:'무엇이 궁금하신가요? (필수)', ph:'예: 올해 이직해도 될까요? / 연애운·재물운 흐름이 궁금해요', note:'광고 1회 시청 후 종합사주 풀이를 무료로 확인하세요.', watch:'광고 보고 무료 풀이 보기', openFree:'광고 보고 무료 풀이 보기', concernHead:'입력하신 고민 맞춤 심층 풀이', savedTag:'보관함에 저장되었습니다. 다시 볼 때는 광고가 없습니다.' },
    ja:      { lbl:'気になるお悩み（必須）', ph:'例：転職の時期／恋愛運・金運の流れなど', note:'広告を1回視聴すると総合四柱推命を無料で確認できます。', watch:'広告を1回見て無料鑑定を見る', openFree:'鑑定を見る', concernHead:'ご相談内容に合わせた詳細鑑定', savedTag:'保存済みのため次回から広告なしで閲覧できます。' },
    'zh-CN': { lbl:'想咨询的烦恼（必填）', ph:'例：今年适合跳槽吗？／感情与财运走势', note:'观看1次广告后即可免费查看完整综合八字解读。', watch:'看1次广告免费看完整解读', openFree:'查看完整解读', concernHead:'针对您问题的深度解读', savedTag:'已保存至收藏夹，再次查看无需广告。' },
    'zh-TW': { lbl:'想諮詢的煩惱（必填）', ph:'例：今年適合轉職嗎？／感情與財運走勢', note:'觀看1次廣告後即可免費查看完整綜合八字解讀。', watch:'看1次廣告免費看完整解讀', openFree:'查看完整解讀', concernHead:'針對您問題的深度解讀', savedTag:'已儲存至收藏夾，再次查看無需廣告。' },
    es:      { lbl:'¿Qué te preocupa? (Obligatorio)', ph:'Ej: Cambio de trabajo, amor o finanzas este año...', note:'Mira 1 anuncio cortos para ver tu lectura Saju completa gratis.', watch:'Ver 1 anuncio y lectura gratis', openFree:'Ver lectura completa', concernHead:'Guía detallada para tu pregunta', savedTag:'Guardado en Biblioteca: ábrelo de nuevo sin anuncios.' },
    pt:      { lbl:'O que você quer saber? (Obligatorio)', ph:'Ex: Mudança de emprego, amor ou finanças...', note:'Assista a 1 anúncio curtos para ver a leitura completa grátis.', watch:'Ver 1 anúncio e leitura grátis', openFree:'Ver leitura completa', concernHead:'Análise detalhada para sua pergunta', savedTag:'Salvo na Biblioteca: reabra sem anúncios.' },
    fr:      { lbl:'Votre question (Obligatoire)', ph:'Ex : Carrière, amour ou finances cette année...', note:'Regardez 1 pub pour débloquer la lecture complète gratuite.', watch:'Voir 1 pub et lecture gratuite', openFree:'Voir la lecture complète', concernHead:'Analyse dédiée à votre question', savedTag:'Enregistré : réouvrable sans publicité.' },
    de:      { lbl:'Dein Anliegen (Required)', ph:'z. B. Jobwechsel, Liebe oder Finanzen...', note:'Sieh dir 1 Anzeige an, um die volle Analyse gratis zu sehen.', watch:'1 Anzeige & volle Analyse gratis', openFree:'Analyse ansehen', concernHead:'Vertiefte Antwort zu deiner Frage', savedTag:'Gespeichert – jederzeit werbefrei wieder öffnen.' },
    th:      { lbl:'เรื่องที่อยากปรึกษา (จำเป็น)', ph:'เช่น ย้ายงาน ความรัก หรือการเงินปีนี้...', note:'ดูโฆษณา 1 ครั้งเพื่อเปิดผลวิเคราะห์เต็มฟรี', watch:'ดูโฆษณา 1 ครั้งเพื่อดูผลเต็มฟรี', openFree:'ดูผลวิเคราะห์เต็ม', concernHead:'คำแนะนำเจาะลึกตามคำถามของคุณ', savedTag:'บันทึกในคลังแล้ว เปิดซ้ำได้โดยไม่มีโฆษณา' },
    vi:      { lbl:'Điều bạn băn khoăn (Bắt buộc)', ph:'VD: Đổi việc, tình duyên hay tài chính năm nay...', note:'Xem 1 quảng cáo ngắn để mở luận giải đầy đủ miễn phí.', watch:'Xem 1 QC & mở luận giải miễn phí', openFree:'Xem luận giải đầy đủ', concernHead:'Luận giải chi tiết theo câu hỏi của bạn', savedTag:'Đã lưu vào Thư viện, xem lại không cần quảng cáo.' },
    id:      { lbl:'Pertanyaanmu (Wajib)', ph:'Contoh: Pindah kerja, cinta, atau keuangan tahun ini...', note:'Tonton 1 iklan singkat untuk membuka hasil lengkap gratis.', watch:'Tonton 1 Iklan & Lihat Hasil Gratis', openFree:'Lihat Hasil Lengkap', concernHead:'Penjelasan mendalam untuk pertanyaanmu', savedTag:'Tersimpan di Pustaka, buka ulang tanpa iklan.' }
  };


  // Track active top category so Reunion (재회) displays its dedicated title & custom guidance!
  window.KSD_LAST_CAT = window.KSD_LAST_CAT || '';
  document.addEventListener('click', function (ev) {
    var cb = ev.target && ev.target.closest('#cat-strip button[data-cat]');
    if (cb) {
      window.KSD_LAST_CAT = cb.getAttribute('data-cat') || '';
      setTimeout(function () { if (typeof window.KSD_MOUNT_SAJU_AD === 'function') window.KSD_MOUNT_SAJU_AD(); }, 100);
    }
  }, true);


  var REUNION_Q_I18N = {
    ko: {
      head: '추천 질문',
      note: '상대방의 속마음, 연락 시기, 재회 가능성을 확정적으로 단정하지 않고, 만세력 흐름을 바탕으로 현실적인 관계 회복 조언을 드립니다.',
      qs: [
        '헤어진 연인과 다시 만날 수 있을까요?',
        '헤어진 상대에게 다시 연락이 올까요?',
        '제가 먼저 연락해도 괜찮을까요?',
        '다시 만나면 이전보다 행복한 관계를 만들 수 있을까요?',
        '재회를 기다리는 것이 좋을까요, 새로운 인연을 만나는 것이 좋을까요?'
      ]
    },
    en: {
      head: 'Suggested Questions',
      note: 'Without guaranteeing feelings, contact timing, or reunion, this reading offers realistic recovery advice based on your Saju flow.',
      qs: [
        'Could my ex and I get back together?',
        'Will my ex reach out to me again?',
        'Is it okay for me to reach out first?',
        'If we reunite, can we build a happier relationship than before?',
        'Should I wait for a reunion or meet someone new?'
      ]
    },
    ja: {
      head: 'おすすめの質問',
      note: 'お相手の本心・連絡時期・復縁の可能性を断定せず、四柱推命の流れから現実的な関係修復のヒントをお届けします。',
      qs: [
        '別れた恋人とまた会えるでしょうか？',
        '別れた相手からまた連絡は来ますか？',
        '私から先に連絡しても大丈夫ですか？',
        '復縁したら以前より幸せな関係を築けますか？',
        '復縁を待つべきですか、新しい出会いに進むべきですか？'
      ]
    },
    'zh-CN': {
      head: '推荐提问',
      note: '不武断判定对方内心、联系时间或复合可能，仅结合八字走势提供务实的关系修复建议。',
      qs: [
        '我和前任还能再见面吗？',
        '前任还会再联系我吗？',
        '我先主动联系可以吗？',
        '如果复合，能建立比以前更幸福的关系吗？',
        '该等待复合，还是去认识新的缘分？'
      ]
    },
    'zh-TW': {
      head: '推薦提問',
      note: '不武斷判定對方內心、聯繫時間或復合可能，僅結合八字走勢提供務實的關係修復建議。',
      qs: [
        '我和前任還能再見面嗎？',
        '前任還會再聯繫我嗎？',
        '我先主動聯繫可以嗎？',
        '如果復合，能建立比以前更幸福的關係嗎？',
        '該等待復合，還是去認識新的緣分？'
      ]
    },
    es: {
      head: 'Preguntas sugeridas',
      note: 'Sin garantizar sentimientos, fechas de contacto ni reconciliación, ofrece consejos realistas según tu flujo Saju.',
      qs: [
        '¿Podré volver a verme con mi ex pareja?',
        '¿Volverá mi ex a ponerse en contacto conmigo?',
        '¿Está bien si escribo primero?',
        'Si volvemos, ¿podremos tener una relación más feliz que antes?',
        '¿Conviene esperar una reconciliación o conocer a alguien nuevo?'
      ]
    },
    pt: {
      head: 'Perguntas sugeridas',
      note: 'Sem garantir sentimentos, data de contato ou volta, traz conselhos realistas com base no seu fluxo Saju.',
      qs: [
        'Posso voltar a ficar com meu ex?',
        'Meu ex vai entrar em contato comigo de novo?',
        'Tudo bem eu mandar mensagem primeiro?',
        'Se voltarmos, podemos construir uma relação mais feliz?',
        'É melhor esperar a volta ou conhecer alguém novo?'
      ]
    },
    fr: {
      head: 'Questions suggérées',
      note: 'Sans garantir sentiments, délai de contact ni retour, propose des conseils réalistes selon votre Saju.',
      qs: [
        'Pourrai-je retrouver mon ex ?',
        'Mon ex va-t-il me recontacter ?',
        'Puis-je prendre contact en premier ?',
        'Si nous reprenons, serons-nous plus heureux qu’avant ?',
        'Vaut-il mieux attendre un retour ou rencontrer quelqu’un de nouveau ?'
      ]
    },
    de: {
      head: 'Vorgeschlagene Fragen',
      note: 'Ohne Gefühle, Kontaktzeitpunkt oder Neubeginn zu garantieren, gibt die Deutung realistische Impulse nach deinem Saju-Fluss.',
      qs: [
        'Kann ich wieder mit meinem Ex zusammenkommen?',
        'Wird sich mein Ex noch einmal melden?',
        'Ist es okay, wenn ich mich zuerst melde?',
        'Können wir bei einem Neustart glücklicher werden als zuvor?',
        'Sollte ich auf einen Neustart warten oder jemand Neuen kennenlernen?'
      ]
    },
    th: {
      head: 'คำถามแนะนำ',
      note: 'ไม่ฟันธงใจอีกฝ่าย เวลาติดต่อ หรือโอกาสคืนดี แต่ให้คำแนะนำการฟื้นฟูความสัมพันธ์อย่างเป็นจริงตามดวงสี่เสา',
      qs: [
        'ฉันจะได้กลับมาเจอกับแฟนเก่าไหม?',
        'แฟนเก่าจะติดต่อกลับมาอีกไหม?',
        'ฉันทักไปก่อนจะโอเคไหม?',
        'ถ้ากลับมาคบกันจะมีความสุขกว่าเดิมได้ไหม?',
        'ควรรอคืนดีหรือเปิดใจเจอคนใหม่ดี?'
      ]
    },
    vi: {
      head: 'Câu hỏi gợi ý',
      note: 'Không khẳng định suy nghĩ đối phương, thời điểm liên lạc hay khả năng quay lại, chỉ gợi ý thực tế theo dòng Tứ Trụ.',
      qs: [
        'Tôi và người yêu cũ có thể gặp lại nhau không?',
        'Người cũ có liên lạc lại với tôi không?',
        'Tôi chủ động liên lạc trước có ổn không?',
        'Nếu quay lại, chúng tôi có thể hạnh phúc hơn trước không?',
        'Nên chờ quay lại hay gặp gỡ nhân duyên mới?'
      ]
    },
    id: {
      head: 'Pertanyaan Rekomendasi',
      note: 'Tidak memastikan perasaan, waktu kontak, atau peluang balikan, memberi saran pemulihan realistis dari aliran Saju.',
      qs: [
        'Bisakah saya kembali bersama mantan?',
        'Apakah mantan akan menghubungi saya lagi?',
        'Apakah boleh jika saya menghubungi duluan?',
        'Jika balikan, bisakah hubungan lebih bahagia dari sebelumnya?',
        'Lebih baik menunggu balikan atau bertemu orang baru?'
      ]
    }
  };

  var WEALTH_Q_I18N = {
    ko: {
      head: '추천 질문',
      note: '특정 투자 종목의 수익이나 금전적 성공을 확정적으로 단정하지 않고, 만세력 흐름을 바탕으로 현실적인 재무 관리 방향을 살펴봅니다.',
      qs: [
        '올해 저의 재물운은 어떻게 흘러갈까요?',
        '저는 언제쯤 경제적으로 여유로워질까요?',
        '저에게 잘 맞는 돈 버는 방법은 무엇인가요?',
        '투자와 재테크에 있어 어떤 점을 주의해야 할까요?',
        '앞으로 10년간 저의 재물운은 어떻게 변화할까요?'
      ]
    },
    en: {
      head: 'Suggested Questions',
      note: 'Without guaranteeing investment returns or financial success, this reading offers realistic money management guidance based on your Saju flow.',
      qs: [
        'How will my wealth luck flow this year?',
        'When might I feel more financially comfortable?',
        'What way of earning money suits me best?',
        'What should I be careful about in investing and personal finance?',
        'How will my financial luck shift over the next 10 years?'
      ]
    },
    ja: {
      head: 'おすすめの質問',
      note: '特定の投資商品の利益や金銭的成功を断定せず、四柱推命の流れから現実的な資産管理のヒントをお届けします。',
      qs: [
        '今年の私の金運はどのように流れますか？',
        'いつ頃、経済的に余裕が出てきますか？',
        '私に合ったお金の稼ぎ方は何ですか？',
        '投資や資産運用で気をつけるべき点は？',
        'これから10年間の金運はどう変化しますか？'
      ]
    },
    'zh-CN': {
      head: '推荐提问',
      note: '不保证具体投资标的收益或财运结果，仅结合八字走势提供务实的财务管理参考。',
      qs: [
        '今年我的财运会如何走向？',
        '我大概什么时候会在经济上更宽裕？',
        '适合我的赚钱方式是什么？',
        '投资和理财时需要注意什么？',
        '未来10年我的财运会有怎样的变化？'
      ]
    },
    'zh-TW': {
      head: '推薦提問',
      note: '不保證具體投資標的收益或財運結果，僅結合八字走勢提供務實的財務管理參考。',
      qs: [
        '今年我的財運會如何走向？',
        '我大概什麼時候會在經濟上更寬裕？',
        '適合我的賺錢方式是什麼？',
        '投資和理財時需要注意什麼？',
        '未來10年我的財運會有怎樣的變化？'
      ]
    },
    es: {
      head: 'Preguntas sugeridas',
      note: 'Sin garantizar rendimientos ni éxito financiero, ofrece orientación realista de gestión del dinero según tu flujo Saju.',
      qs: [
        '¿Cómo fluirá mi suerte financiera este año?',
        '¿Cuándo podría sentirme más cómodo económicamente?',
        '¿Qué forma de ganar dinero se adapta mejor a mí?',
        '¿En qué debo tener cuidado al invertir y ahorrar?',
        '¿Cómo cambiará mi suerte económica en los próximos 10 años?'
      ]
    },
    pt: {
      head: 'Perguntas sugeridas',
      note: 'Sem garantir retornos de investimento ou sucesso financeiro, traz orientação realista segundo seu fluxo Saju.',
      qs: [
        'Como vai fluir minha sorte financeira este ano?',
        'Quando posso ficar mais tranquilo financeiramente?',
        'Qual jeito de ganhar dinheiro combina mais comigo?',
        'Com o que devo ter cuidado ao investir e poupar?',
        'Como minha sorte financeira vai mudar nos próximos 10 anos?'
      ]
    },
    fr: {
      head: 'Questions suggérées',
      note: 'Sans garantir de rendement ni de réussite financière, propose des repères réalistes selon votre Saju.',
      qs: [
        'Comment ma chance financière évoluera-t-elle cette année ?',
        'Quand pourrais-je être plus à l’aise financièrement ?',
        'Quelle façon de gagner de l’argent me convient le mieux ?',
        'À quoi dois-je faire attention en investissant ?',
        'Comment ma chance financière va-t-elle évoluer sur 10 ans ?'
      ]
    },
    de: {
      head: 'Vorgeschlagene Fragen',
      note: 'Ohne Anlagerenditen oder finanziellen Erfolg zu garantieren, gibt die Deutung realistische Impulse nach deinem Saju-Fluss.',
      qs: [
        'Wie entwickelt sich mein Geldglück dieses Jahr?',
        'Wann könnte ich finanziell entspannter sein?',
        'Welche Art Geld zu verdienen passt am besten zu mir?',
        'Worauf sollte ich beim Investieren und Sparen achten?',
        'Wie verändert sich mein Geldglück in den nächsten 10 Jahren?'
      ]
    },
    th: {
      head: 'คำถามแนะนำ',
      note: 'ไม่ฟันธงผลตอบแทนการลงทุนหรือความสำเร็จทางการเงิน แต่ให้แนวทางบริหารเงินอย่างเป็นจริงตามดวงสี่เสา',
      qs: [
        'ปีนี้ดวงการเงินของฉันจะไหลไปทางไหน?',
        'ฉันจะเริ่มคล่องตัวทางการเงินช่วงไหน?',
        'วิธีหาเงินแบบไหนที่เหมาะกับฉันที่สุด?',
        'การลงทุนและออมเงินควรระวังเรื่องอะไรบ้าง?',
        'อีก 10 ปีข้างหน้าดวงการเงินจะเปลี่ยนไปอย่างไร?'
      ]
    },
    vi: {
      head: 'Câu hỏi gợi ý',
      note: 'Không đảm bảo lợi nhuận đầu tư hay thành công tài chính, chỉ gợi ý quản lý tiền thực tế theo dòng Tứ Trụ.',
      qs: [
        'Tài lộc năm nay của tôi sẽ diễn biến thế nào?',
        'Khi nào tôi có thể dư dả hơn về tài chính?',
        'Cách kiếm tiền nào phù hợp nhất với tôi?',
        'Khi đầu tư và quản lý tài chính cần lưu ý gì?',
        'Trong 10 năm tới vận tài chính sẽ thay đổi ra sao?'
      ]
    },
    id: {
      head: 'Pertanyaan Rekomendasi',
      note: 'Tidak memastikan imbal hasil investasi atau kesuksesan finansial, memberi panduan kelola uang realistis dari aliran Saju.',
      qs: [
        'Bagaimana aliran rezeki saya tahun ini?',
        'Kapan saya bisa lebih lega secara finansial?',
        'Cara menghasilkan uang seperti apa yang cocok untuk saya?',
        'Apa yang perlu diwaspadai dalam investasi dan keuangan?',
        'Bagaimana perubahan rezeki saya dalam 10 tahun ke depan?'
      ]
    }
  };

  var CAREER_Q_I18N = {
    ko: {
      head: '추천 질문',
      note: '취업이나 승진 성공을 확정적으로 단정하지 않고, 만세력 흐름을 바탕으로 현실적인 준비 방향과 실천 조언을 드립니다.',
      qs: [
        '저의 사주에 가장 잘 맞는 직업은 무엇인가요?',
        '올해 취업운은 어떻고 언제 기회가 찾아올까요?',
        '지금 직장을 계속 다니는 것이 좋을까요, 이직하는 것이 좋을까요?',
        '저에게 직장생활과 개인사업 중 어느 쪽이 더 잘 맞을까요?',
        '앞으로 승진과 직업적 성공을 위해 무엇을 준비해야 할까요?'
      ]
    },
    en: {
      head: 'Suggested Questions',
      note: 'Without guaranteeing hiring or promotion, this reading offers realistic career preparation guidance based on your Saju flow.',
      qs: [
        'What career suits my Saju chart best?',
        'How is my job-hunting luck this year and when might opportunities open?',
        'Should I stay at my current job or consider switching?',
        'Does corporate employment or running my own business fit me better?',
        'What should I prepare for future promotions and career growth?'
      ]
    },
    ja: {
      head: 'おすすめの質問',
      note: '就職や昇進の成功を断定せず、四柱推命の流れから現実的な準備方向と行動アドバイスをお届けします。',
      qs: [
        '私の四柱推命に最も合う職業は何ですか？',
        '今年の就職運はどうですか？チャンスはいつ頃？',
        '今の職場を続けるべきか、転職すべきか？',
        '会社員と個人事業、どちらが私に合っていますか？',
        '今後の昇進やキャリア成功のために何を準備すべき？'
      ]
    },
    'zh-CN': {
      head: '推荐提问',
      note: '不保证求职或晋升必然成功，仅结合八字走势提供务实的职业准备建议。',
      qs: [
        '我的八字最适合什么职业？',
        '今年求职运势如何，什么时候会有机会？',
        '应该继续留在现在的公司，还是跳槽更好？',
        '上班和自己创业，哪一种更适合我？',
        '为了今后的晋升与职业发展，需要准备什么？'
      ]
    },
    'zh-TW': {
      head: '推薦提問',
      note: '不保證求職或晉升必然成功，僅結合八字走勢提供務實的職業準備建議。',
      qs: [
        '我的八字最適合什麼職業？',
        '今年求職運勢如何，什麼時候會有機會？',
        '應該繼續留在現在的公司，還是轉職更好？',
        '上班和自己創業，哪一種更適合我？',
        '為了今後的晉升與職業發展，需要準備什麼？'
      ]
    },
    es: {
      head: 'Preguntas sugeridas',
      note: 'Sin garantizar contratación ni ascenso, ofrece orientación realista de preparación profesional según tu flujo Saju.',
      qs: [
        '¿Qué profesión se adapta mejor a mi carta Saju?',
        '¿Cómo está mi suerte laboral este año y cuándo habrá oportunidades?',
        '¿Conviene seguir en mi trabajo actual o cambiarme?',
        '¿Me conviene más un empleo fijo o un negocio propio?',
        '¿Qué debo preparar para futuros ascensos y éxito profesional?'
      ]
    },
    pt: {
      head: 'Perguntas sugeridas',
      note: 'Sem garantir emprego ou promoção, traz orientação realista de preparo profissional conforme seu fluxo Saju.',
      qs: [
        'Qual profissão combina mais com o meu mapa Saju?',
        'Como está minha sorte para emprego este ano e quando surgem chances?',
        'Devo continuar no emprego atual ou mudar de trabalho?',
        'Combina mais comigo trabalhar em empresa ou ter negócio próprio?',
        'O que devo preparar para promoções e crescimento futuro?'
      ]
    },
    fr: {
      head: 'Questions suggérées',
      note: 'Sans garantir embauche ni promotion, propose des repères réalistes de préparation selon votre Saju.',
      qs: [
        'Quel métier correspond le mieux à mon thème Saju ?',
        'Quelle est ma chance de trouver un emploi cette année ?',
        'Vaut-il mieux rester à mon poste ou changer d’entreprise ?',
        'Le salariat ou l’entrepreneuriat me correspond-il mieux ?',
        'Que dois-je préparer pour évoluer et réussir professionnellement ?'
      ]
    },
    de: {
      head: 'Vorgeschlagene Fragen',
      note: 'Ohne Jobzusage oder Beförderung zu garantieren, gibt die Deutung realistische Impulse nach deinem Saju-Fluss.',
      qs: [
        'Welcher Beruf passt am besten zu meinem Saju-Bild?',
        'Wie stehen meine Jobchancen dieses Jahr?',
        'Sollte ich im aktuellen Job bleiben oder wechseln?',
        'Passt eine Festanstellung oder Selbstständigkeit besser zu mir?',
        'Was sollte ich für Beförderung und beruflichen Erfolg vorbereiten?'
      ]
    },
    th: {
      head: 'คำถามแนะนำ',
      note: 'ไม่ฟันธงเรื่องได้งานหรือเลื่อนตำแหน่ง แต่ให้แนวทางเตรียมตัวอย่างเป็นจริงตามดวงสี่เสา',
      qs: [
        'อาชีพไหนเหมาะกับดวงสี่เสาของฉันที่สุด?',
        'ปีนี้ดวงหางานเป็นอย่างไร โอกาสจะเข้ามาช่วงไหน?',
        'ควรทำงานที่เดิมต่อหรือย้ายงานดี?',
        'งานประจำกับธุรกิจส่วนตัว แบบไหนเหมาะกับฉันมากกว่า?',
        'ควรเตรียมอะไรเพื่อการเลื่อนตำแหน่งและความสำเร็จ?'
      ]
    },
    vi: {
      head: 'Câu hỏi gợi ý',
      note: 'Không đảm bảo chắc chắn xin được việc hay thăng tiến, chỉ gợi ý hướng chuẩn bị thực tế theo Tứ Trụ.',
      qs: [
        'Nghề nghiệp nào hợp nhất với lá số Tứ Trụ của tôi?',
        'Năm nay vận xin việc thế nào và khi nào có cơ hội?',
        'Nên tiếp tục công việc hiện tại hay chuyển việc?',
        'Đi làm thuê hay tự kinh doanh hợp với tôi hơn?',
        'Nên chuẩn bị gì cho việc thăng tiến và thành công?'
      ]
    },
    id: {
      head: 'Pertanyaan Rekomendasi',
      note: 'Tidak memastikan diterima kerja atau promosi, memberi panduan persiapan karier realistis dari aliran Saju.',
      qs: [
        'Profesi apa yang paling cocok dengan bagan Saju saya?',
        'Bagaimana peluang kerja tahun ini dan kapan kesempatannya datang?',
        'Sebaiknya bertahan di pekerjaan sekarang atau pindah?',
        'Lebih cocok bekerja kantoran atau usaha sendiri?',
        'Apa yang perlu disiapkan untuk promosi dan sukses karier?'
      ]
    }
  };

  var BUSINESS_Q_I18N = {
    ko: {
      head: '추천 질문',
      note: '사업 성공, 매출, 투자 수익을 확정적으로 단정하지 않고, 만세력 흐름을 바탕으로 현실적인 경영·실천 조언을 드립니다.',
      qs: [
        '저는 사업을 하면 성공할 수 있는 사주인가요?',
        '저에게 가장 잘 맞는 사업 업종은 무엇인가요?',
        '올해 창업하거나 새로운 사업을 시작해도 좋을까요?',
        '혼자 사업하는 것과 동업하는 것 중 어느 쪽이 저에게 잘 맞을까요?',
        '현재 사업을 유지할까요, 확장할까요, 새로운 사업으로 전환할까요?'
      ]
    },
    en: {
      head: 'Suggested Questions',
      note: 'Without guaranteeing business success, revenue, or returns, this reading offers realistic management guidance based on your Saju flow.',
      qs: [
        'Does my Saju chart support running a successful business?',
        'Which business industry suits me best?',
        'Is this a good year to start a business or launch something new?',
        'Does solo entrepreneurship or a partnership fit me better?',
        'Should I maintain, expand, or pivot my current business?'
      ]
    },
    ja: {
      head: 'おすすめの質問',
      note: '事業の成功・売上・投資利益を断定せず、四柱推命の流れから現実的な経営アドバイスをお届けします。',
      qs: [
        '私は事業をして成功できる四柱推命ですか？',
        '私に最も合う事業分野・業種は何ですか？',
        '今年、起業や新規事業を始めても良いですか？',
        '一人事業と共同経営、どちらが私に合っていますか？',
        '今の事業を維持・拡大・転換のどれにすべきですか？'
      ]
    },
    'zh-CN': {
      head: '推荐提问',
      note: '不保证创业成功、营收或投资收益，仅结合八字走势提供务实的经营与行动建议。',
      qs: [
        '我的八字适合做生意并取得成功吗？',
        '最适合我的创业行业是什么？',
        '今年适合创业或开启新项目吗？',
        '独自经营和合伙经营，哪一种更适合我？',
        '当前事业应该维持、扩张，还是转型？'
      ]
    },
    'zh-TW': {
      head: '推薦提問',
      note: '不保證創業成功、營收或投資收益，僅結合八字走勢提供務實的經營與行動建議。',
      qs: [
        '我的八字適合做生意並取得成功嗎？',
        '最適合我的創業行業是什麼？',
        '今年適合創業或開啟新項目嗎？',
        '獨自經營和合夥經營，哪一種更適合我？',
        '當前事業應該維持、擴張，還是轉型？'
      ]
    },
    es: {
      head: 'Preguntas sugeridas',
      note: 'Sin garantizar éxito, ingresos ni rentabilidad, ofrece consejos realistas de gestión según tu flujo Saju.',
      qs: [
        '¿Mi carta Saju favorece emprender con éxito?',
        '¿Qué sector o tipo de negocio me conviene más?',
        '¿Es buen año para emprender o lanzar un nuevo proyecto?',
        '¿Me conviene emprender solo o con socios?',
        '¿Debo mantener, expandir o cambiar mi negocio actual?'
      ]
    },
    pt: {
      head: 'Perguntas sugeridas',
      note: 'Sem garantir sucesso, faturamento ou lucro, traz orientação realista de gestão segundo seu fluxo Saju.',
      qs: [
        'Meu mapa Saju favorece empreender com sucesso?',
        'Qual ramo de negócio combina mais comigo?',
        'Este é um bom ano para abrir um negócio ou novo projeto?',
        'Combina mais empreender sozinho ou em sociedade?',
        'Devo manter, expandir ou mudar o foco do negócio atual?'
      ]
    },
    fr: {
      head: 'Questions suggérées',
      note: 'Sans garantir réussite, chiffre d’affaires ni gains, propose des repères réalistes selon votre Saju.',
      qs: [
        'Mon thème Saju est-il favorable à la réussite entrepreneuriale ?',
        'Quel secteur d’activité me correspond le mieux ?',
        'Est-ce une bonne année pour lancer une entreprise ?',
        'Entreprendre seul ou en association me convient-il mieux ?',
        'Dois-je maintenir, développer ou réorienter mon activité ?'
      ]
    },
    de: {
      head: 'Vorgeschlagene Fragen',
      note: 'Ohne Geschäftserfolg, Umsatz oder Rendite zu garantieren, gibt die Deutung realistische Impulse nach deinem Saju-Fluss.',
      qs: [
        'Passt eine eigene Unternehmung zu meinem Saju-Bild?',
        'Welche Branche passt am besten zu mir?',
        'Ist dieses Jahr gut für eine Gründung oder ein neues Projekt?',
        'Passt allein gründen oder eine Partnerschaft besser zu mir?',
        'Soll ich mein Geschäft halten, ausbauen oder neu ausrichten?'
      ]
    },
    th: {
      head: 'คำถามแนะนำ',
      note: 'ไม่ฟันธงความสำเร็จ ยอดขาย หรือผลตอบแทน แต่ให้คำแนะนำการบริหารอย่างเป็นจริงตามดวงสี่เสา',
      qs: [
        'ดวงสี่เสาของฉันเหมาะกับการทำธุรกิจไหม?',
        'ประเภทธุรกิจแบบไหนเหมาะกับฉันที่สุด?',
        'ปีนี้เหมาะกับการเริ่มธุรกิจหรือโปรเจกต์ใหม่ไหม?',
        'ทำคนเดียวกับมีหุ้นส่วน แบบไหนเหมาะกับฉันมากกว่า?',
        'ควรประคองธุรกิจเดิม ขยาย หรือเปลี่ยนแนวดี?'
      ]
    },
    vi: {
      head: 'Câu hỏi gợi ý',
      note: 'Không đảm bảo thành công, doanh thu hay lợi nhuận, chỉ gợi ý quản trị thực tế theo Tứ Trụ.',
      qs: [
        'Lá số Tứ Trụ của tôi có hợp làm kinh doanh không?',
        'Ngành nghề kinh doanh nào phù hợp nhất với tôi?',
        'Năm nay có nên khởi nghiệp hay mở dự án mới không?',
        'Làm một mình hay hợp tác kinh doanh hợp với tôi hơn?',
        'Nên duy trì, mở rộng hay chuyển hướng công việc hiện tại?'
      ]
    },
    id: {
      head: 'Pertanyaan Rekomendasi',
      note: 'Tidak memastikan sukses bisnis, omzet, atau keuntungan, memberi panduan kelola realistis dari aliran Saju.',
      qs: [
        'Apakah bagan Saju saya mendukung untuk berbisnis?',
        'Bidang usaha apa yang paling cocok untuk saya?',
        'Apakah tahun ini baik untuk memulai bisnis baru?',
        'Lebih cocok berbisnis sendiri atau bermitra?',
        'Sebaiknya pertahankan, perluas, atau ubah arah bisnis saat ini?'
      ]
    }
  };

  var NEWYEAR_Q_I18N = {
    ko: {
      head: '추천 질문',
      note: '미래의 성공, 질병, 사고 등을 확정적으로 단정하지 않고, 실제 만세력과 2027년 정미년 절기 흐름을 바탕으로 현실적인 방향을 살펴봅니다.',
      qs: [
        '2027년 저의 전체적인 운세는 어떻게 흘러갈까요?',
        '2027년 재물운과 경제적인 기회는 어떨까요?',
        '2027년 연애운과 결혼운은 어떨까요?',
        '2027년 취업, 이직, 승진, 사업운은 어떨까요?',
        '2027년 가장 좋은 달과 주의해야 할 달은 언제인가요?'
      ]
    },
    en: {
      head: 'Suggested Questions',
      note: 'Without guaranteeing success, illness, or accidents, this reading offers realistic 2027 Jeongmi-year guidance based on your Saju chart and solar terms.',
      qs: [
        'How will my overall luck flow in 2027?',
        'What will my wealth luck and financial opportunities look like in 2027?',
        'How are my love and marriage prospects in 2027?',
        'What about job hunting, switching, promotion, or business in 2027?',
        'Which months look strongest and which need extra care in 2027?'
      ]
    },
    ja: {
      head: 'おすすめの質問',
      note: '成功・病気・事故を断定せず、実際の四柱推命と2027年丁未年の節気の流れから現実的な指針をお届けします。',
      qs: [
        '2027年の全体運はどのように流れますか？',
        '2027年の金運と経済的なチャンスはどうですか？',
        '2027年の恋愛運と結婚運はどうですか？',
        '2027年の就職・転職・昇進・事業運はどうですか？',
        '2027年で最も良い月と注意すべき月はいつですか？'
      ]
    },
    'zh-CN': {
      head: '推荐提问',
      note: '不武断保证成功、疾病或意外，仅结合真实八字与2027丁未年节气走势提供务实参考。',
      qs: [
        '2027年我的整体运势会如何走向？',
        '2027年的财运与经济机会怎么样？',
        '2027年的恋爱运和婚姻运如何？',
        '2027年的求职、跳槽、晋升与事业运如何？',
        '2027年哪个月最好，哪个月需要格外注意？'
      ]
    },
    'zh-TW': {
      head: '推薦提問',
      note: '不武斷保證成功、疾病或意外，僅結合真實八字與2027丁未年節氣走勢提供務實參考。',
      qs: [
        '2027年我的整體運勢會如何走向？',
        '2027年的財運與經濟機會怎麼樣？',
        '2027年的戀愛運和婚姻運如何？',
        '2027年的求職、轉職、晉升與事業運如何？',
        '2027年哪個月最好，哪個月需要格外注意？'
      ]
    },
    es: {
      head: 'Preguntas sugeridas',
      note: 'Sin garantizar éxito, enfermedades ni accidentes, ofrece orientación realista para 2027 según tu Saju y términos solares.',
      qs: [
        '¿Cómo fluirá mi suerte general en 2027?',
        '¿Cómo serán mi suerte económica y oportunidades en 2027?',
        '¿Cómo estará mi suerte en el amor y matrimonio en 2027?',
        '¿Qué tal trabajo, cambio, ascenso o negocio en 2027?',
        '¿Cuáles serán mis mejores meses y cuáles requieren cuidado en 2027?'
      ]
    },
    pt: {
      head: 'Perguntas sugeridas',
      note: 'Sem garantir sucesso, doenças ou acidentes, traz orientação realista para 2027 conforme seu Saju e termos solares.',
      qs: [
        'Como vai fluir minha sorte geral em 2027?',
        'Como estarão minha sorte financeira e oportunidades em 2027?',
        'Como será minha sorte no amor e casamento em 2027?',
        'E emprego, mudança, promoção ou negócio em 2027?',
        'Quais meses parecem melhores e quais pedem cuidado em 2027?'
      ]
    },
    fr: {
      head: 'Questions suggérées',
      note: 'Sans garantir réussite, maladie ni accident, propose des repères réalistes pour 2027 selon votre Saju.',
      qs: [
        'Comment ma chance générale évoluera-t-elle en 2027 ?',
        'Quelles seront mes opportunités financières en 2027 ?',
        'Quelles sont mes perspectives amour et mariage en 2027 ?',
        'Qu’en est-il de l’emploi, évolution et business en 2027 ?',
        'Quels mois sont les plus favorables ou délicats en 2027 ?'
      ]
    },
    de: {
      head: 'Vorgeschlagene Fragen',
      note: 'Ohne Erfolg, Krankheit oder Unfälle zu garantieren, gibt die Deutung realistische Impulse für 2027 nach deinem Saju.',
      qs: [
        'Wie entwickelt sich mein Gesamtglück 2027?',
        'Wie stehen meine Geldchancen und Finanzen 2027?',
        'Wie sieht mein Liebes- und Heiratsglück 2027 aus?',
        'Wie stehen Job, Wechsel, Beförderung oder Geschäft 2027?',
        'Welche Monate sind 2027 am stärksten und welche heikel?'
      ]
    },
    th: {
      head: 'คำถามแนะนำ',
      note: 'ไม่ฟันธงความสำเร็จ อาการป่วย หรืออุบัติเหตุ แต่ให้แนวทางปี 2027 ตามดวงสี่เสาและฤดูกาลจริง',
      qs: [
        'ปี 2027 ดวงโดยรวมของฉันจะไหลไปทางไหน?',
        'ปี 2027 ดวงการเงินและโอกาสทางเศรษฐกิจเป็นอย่างไร?',
        'ปี 2027 ดวงความรักและการแต่งงานเป็นอย่างไร?',
        'ปี 2027 ดวงงาน ย้ายงาน เลื่อนตำแหน่ง และธุรกิจเป็นอย่างไร?',
        'ปี 2027 เดือนไหนดีที่สุดและเดือนไหนควรระวังเป็นพิเศษ?'
      ]
    },
    vi: {
      head: 'Câu hỏi gợi ý',
      note: 'Không đảm bảo thành công, bệnh tật hay tai nạn, chỉ gợi ý thực tế năm 2027 theo Tứ Trụ và tiết khí.',
      qs: [
        'Vận trình tổng thể năm 2027 của tôi sẽ ra sao?',
        'Tài lộc và cơ hội kinh tế năm 2027 thế nào?',
        'Tình duyên và hôn nhân năm 2027 có thuận lợi không?',
        'Công việc, chuyển việc, thăng tiến và kinh doanh năm 2027 ra sao?',
        'Tháng nào tốt nhất và tháng nào cần lưu ý nhất trong năm 2027?'
      ]
    },
    id: {
      head: 'Pertanyaan Rekomendasi',
      note: 'Tidak memastikan sukses, penyakit, atau kecelakaan, memberi panduan realistis 2027 sesuai Saju dan musim matahari.',
      qs: [
        'Bagaimana aliran keberuntungan saya secara umum di 2027?',
        'Bagaimana rezeki dan peluang finansial saya di 2027?',
        'Bagaimana peluang cinta dan pernikahan saya di 2027?',
        'Bagaimana kerja, pindah kerja, promosi, atau bisnis di 2027?',
        'Bulan mana paling baik dan mana yang perlu diwaspadai di 2027?'
      ]
    }
  };

  var LOVE_Q_I18N = {
    ko: {
      head: '추천 질문',
      note: '상대방의 속마음이나 미래를 단정하지 않고, 만세력 흐름을 바탕으로 현실적인 연애 방향을 함께 살펴봅니다.',
      qs: [
        '올해 새로운 인연을 만날 수 있을까요?',
        '제가 좋아하는 사람과 연인이 될 수 있을까요?',
        '저에게 잘 맞는 이상형은 어떤 사람인가요?',
        '지금 만나는 사람과 오래 함께할 수 있을까요?',
        '저의 결혼운은 언제 들어올까요?'
      ]
    },
    en: {
      head: 'Suggested Questions',
      note: 'Rather than claiming to know someone’s thoughts or guaranteeing the future, this reading offers realistic guidance based on your Saju flow.',
      qs: [
        'Will I meet someone new this year?',
        'Could the person I like and I become a couple?',
        'What kind of partner suits me best?',
        'Can I stay together long-term with who I am seeing now?',
        'When might my marriage luck open up?'
      ]
    },
    ja: {
      head: 'おすすめの質問',
      note: 'お相手の本心や未来を断定せず、四柱推命の流れから現実的な恋愛のヒントをお届けします。',
      qs: [
        '今年、新しい出会いはありますか？',
        '好きな人と恋人になれますか？',
        '私に合う理想のタイプはどんな人ですか？',
        '今付き合っている人と長く続けられますか？',
        '私の結婚運はいつ巡ってきますか？'
      ]
    },
    'zh-CN': {
      head: '推荐提问',
      note: '不武断猜测对方内心或保证未来，仅结合八字走势提供务实的感情参考。',
      qs: [
        '今年能遇到新的缘分吗？',
        '我和喜欢的人有机会在一起吗？',
        '适合我的理想型是什么样的人？',
        '和现在交往的人能走得长久吗？',
        '我的婚姻运大概什么时候到来？'
      ]
    },
    'zh-TW': {
      head: '推薦提問',
      note: '不武斷猜測對方內心或保證未來，僅結合八字走勢提供務實的感情參考。',
      qs: [
        '今年能遇到新的緣分嗎？',
        '我和喜歡的人有機會在一起嗎？',
        '適合我的理想型是什麼樣的人？',
        '和現在交往的人能走得長久嗎？',
        '我的婚姻運大概什麼時候到來？'
      ]
    },
    es: {
      head: 'Preguntas sugeridas',
      note: 'Sin afirmar leer la mente ajena ni garantizar el futuro, ofrece orientación realista según tu flujo Saju.',
      qs: [
        '¿Conoceré a alguien nuevo este año?',
        '¿Podría ser pareja de la persona que me gusta?',
        '¿Qué tipo de persona combina mejor conmigo?',
        '¿Podré durar mucho con quien salgo ahora?',
        '¿Cuándo podría abrirse mi suerte de matrimonio?'
      ]
    },
    pt: {
      head: 'Perguntas sugeridas',
      note: 'Sem garantir o futuro nem afirmar o que o outro pensa, traz orientação realista pelo seu fluxo Saju.',
      qs: [
        'Vou conhecer alguém novo este ano?',
        'Posso virar casal com quem eu gosto?',
        'Qual tipo de pessoa combina mais comigo?',
        'Posso ficar por muito tempo com quem estou agora?',
        'Quando minha sorte no casamento pode abrir?'
      ]
    },
    fr: {
      head: 'Questions suggérées',
      note: 'Sans prétendre lire les pensées ni garantir l’avenir, cette lecture propose des repères réalistes selon votre Saju.',
      qs: [
        'Vais-je faire une nouvelle rencontre cette année ?',
        'Puis-je me mettre en couple avec la personne qui me plaît ?',
        'Quel genre de personne me correspond le mieux ?',
        'Puis-je construire sur la durée avec mon partenaire actuel ?',
        'Quand ma chance en mariage pourrait-elle s’ouvrir ?'
      ]
    },
    de: {
      head: 'Vorgeschlagene Fragen',
      note: 'Ohne Gedanken zu erraten oder die Zukunft zu garantieren, bietet diese Deutung realistische Impulse nach deinem Saju-Fluss.',
      qs: [
        'Lerne ich dieses Jahr jemand Neuen kennen?',
        'Könnte aus meinem Schwarm und mir ein Paar werden?',
        'Welcher Typ Mensch passt am besten zu mir?',
        'Kann meine aktuelle Beziehung langfristig halten?',
        'Wann könnte sich mein Heiratsglück öffnen?'
      ]
    },
    th: {
      head: 'คำถามแนะนำ',
      note: 'ไม่ฟันธงใจอีกฝ่ายหรืออนาคต แต่ให้แนวทางความรักตามกระแสสี่เสาอย่างเป็นจริง',
      qs: [
        'ปีนี้มีโอกาสเจอคนใหม่ไหม?',
        'กับคนที่แอบชอบจะพัฒนาเป็นแฟนได้ไหม?',
        'คนในอุดมคติที่เหมาะกับฉันเป็นแบบไหน?',
        'กับคนที่คบอยู่ตอนนี้จะไปกันได้นานไหม?',
        'ดวงแต่งงานของฉันจะเปิดช่วงไหน?'
      ]
    },
    vi: {
      head: 'Câu hỏi gợi ý',
      note: 'Không khẳng định suy nghĩ đối phương hay chắc chắn tương lai, bài xem gợi ý thực tế theo dòng Tứ Trụ.',
      qs: [
        'Năm nay tôi có thể gặp nhân duyên mới không?',
        'Tôi và người mình thích có thể thành đôi không?',
        'Mẫu người phù hợp nhất với tôi là ai?',
        'Tôi có thể gắn bó lâu dài với người hiện tại không?',
        'Khi nào vận hôn nhân của tôi mở ra?'
      ]
    },
    id: {
      head: 'Pertanyaan Rekomendasi',
      note: 'Tidak menebak isi hati atau memastikan masa depan, bacaan ini memberi panduan realistis sesuai aliran Saju.',
      qs: [
        'Apakah tahun ini saya bisa bertemu orang baru?',
        'Bisakah saya dan orang yang saya suka jadi pasangan?',
        'Tipe pasangan seperti apa yang cocok untuk saya?',
        'Bisakah hubungan saya sekarang bertahan lama?',
        'Kapan peluang pernikahan saya terbuka?'
      ]
    }
  };

  var CAT_READING_META = {
    newyear: {
      ko: { title:'봉황 여왕 2027 정미년 신년사주 & 상세 종합사주', lbl:'2027년 고민을 적거나 아래 추천 질문을 눌러 주세요 (필수)', ph:'예: 2027년 저의 전체적인 운세는 어떻게 흘러갈까요?', note:'광고 1회 시청 후 2027년 신년 집중 상담과 상세 종합사주를 무료로 확인하세요.' },
      en: { title:'Phoenix Empress 2027 New Year & Full Saju', lbl:'Write your 2027 question or tap below (Required)', ph:'e.g. How will my overall luck flow in 2027?', note:'Watch 1 short ad to unlock 2027 consultation & full Saju for free.' },
      ja: { title:'鳳凰女王の2027年丁未年・新年四柱推命＆総合鑑定', lbl:'2027年のお悩みを入力するか下から選んでください（必須）', ph:'例：2027年の全体運はどのように流れますか？', note:'広告を1回視聴すると2027年相談と総合鑑定を無料で確認できます。' },
      'zh-CN': { title:'凤凰女皇2027丁未年运与综合详批', lbl:'请填写2027年烦恼或点击下方提问（必填）', ph:'例：2027年我的整体运势会如何走向？', note:'观看1次广告后即可免费查看2027详解与完整综合八字。' },
      'zh-TW': { title:'鳳凰女皇2027丁未年運與綜合詳批', lbl:'請填寫2027年煩惱或點擊下方提問（必填）', ph:'例：2027年我的整體運勢會如何走向？', note:'觀看1次廣告後即可免費查看2027詳解與完整綜合八字。' },
      es: { title:'Emperatriz Fénix 2027 y Saju Completo', lbl:'Escribe tu pregunta de 2027 o elige abajo (Obligatorio)', ph:'Ej: ¿Cómo fluirá mi suerte general en 2027?', note:'Mira 1 anuncio cortos para ver tu consulta 2027 y Saju gratis.' },
      pt: { title:'Imperatriz Fênix 2027 e Saju Completo', lbl:'Escreva sua dúvida de 2027 ou toque abaixo (Obrigatório)', ph:'Ex: Como vai fluir minha sorte geral em 2027?', note:'Assista 1 anúncio curtos para liberar a consulta 2027 e Saju grátis.' },
      fr: { title:'Impératrice Phénix 2027 et Saju Complet', lbl:'Écrivez votre question 2027 ou choisissez ci-dessous (Requis)', ph:'Ex : Comment ma chance évoluera-t-elle en 2027 ?', note:'Regardez 1 courte pub pour débloquer l’analyse 2027 et Saju.' },
      de: { title:'Phönix-Kaiserin 2027 & Vollständiges Saju', lbl:'Schreibe deine Frage zu 2027 oder wähle unten (Pflicht)', ph:'Z. B.: Wie entwickelt sich mein Gesamtglück 2027?', note:'Nach 1 kurzen Anzeige sind 2027-Beratung & Saju frei.' },
      th: { title:'จักรพรรดินีหงส์ไฟ 2027 และสี่เสาฉบับเต็ม', lbl:'พิมพ์คำถามปี 2027 หรือกดด้านล่าง (จำเป็น)', ph:'เช่น ปี 2027 ดวงโดยรวมจะเป็นอย่างไร?', note:'ดูโฆษณา 1 ครั้งเพื่อปลดล็อกดวงปี 2027 และสี่เสาฉบับเต็มฟรี' },
      vi: { title:'Phượng Hoàng 2027 & Tứ Trụ Chi Tiết', lbl:'Nhập băn khoăn 2027 hoặc chọn bên dưới (Bắt buộc)', ph:'Ví dụ: Vận trình năm 2027 sẽ ra sao?', note:'Xem 1 quảng cáo ngắn để mở tư vấn 2027 và Tứ Trụ miễn phí.' },
      id: { title:'Permaisuri Phoenix 2027 & Saju Lengkap', lbl:'Tulis pertanyaan 2027 atau pilih saran di bawah (Wajib)', ph:'Misal: Bagaimana keberuntungan umum di 2027?', note:'Tonton 1 iklan singkat untuk membuka konsultasi 2027 & Saju.' }
    },
    business: {
      ko: { title:'사업사주 & 상세 종합사주', lbl:'사업 고민을 적거나 아래 추천 질문을 눌러 주세요 (필수)', ph:'예: 올해 창업하거나 새로운 사업을 시작해도 좋을까요?', note:'광고 1회 시청 후 사업 집중 상담과 상세 종합사주를 무료로 확인하세요.' },
      en: { title:'Business Saju & Full Reading', lbl:'Write your business question or tap below (Required)', ph:'e.g. Is this a good year to start a business?', note:'Watch 1 short ad to unlock Business consultation & full Saju for free.' },
      ja: { title:'事業四柱推命＆総合鑑定', lbl:'事業のお悩みを入力するか下から選んでください（必須）', ph:'例：今年、起業や新規事業を始めても良いですか？', note:'広告を1回視聴すると事業相談と総合鑑定を無料で確認できます。' },
      'zh-CN': { title:'事业创业八字与综合详批', lbl:'请填写事业烦恼或点击下方提问（必填）', ph:'例：今年适合创业或开启新项目吗？', note:'观看1次广告后即可免费查看事业解析与完整综合八字。' },
      'zh-TW': { title:'事業創業八字與綜合詳批', lbl:'請填寫事業煩惱或點擊下方提問（必填）', ph:'例：今年適合創業或開啟新項目嗎？', note:'觀看1次廣告後即可免費查看事業解析與完整綜合八字。' },
      es: { title:'Negocios Saju y Lectura Completa', lbl:'Escribe tu pregunta de negocio o elige abajo (Obligatorio)', ph:'Ej: ¿Es buen año para emprender?', note:'Mira 1 anuncio cortos para ver la consulta y Saju completo gratis.' },
      pt: { title:'Negócios Saju e Leitura Completa', lbl:'Escreva sua dúvida empresarial ou toque abaixo (Obrigatório)', ph:'Ex: Este é um bom ano para abrir um negócio?', note:'Assista 1 anúncio curtos para liberar a consulta e Saju completo grátis.' },
      fr: { title:'Affaires Saju et Lecture Complète', lbl:'Écrivez votre question business ou choisissez ci-dessous (Requis)', ph:'Ex : Est-ce une bonne année pour lancer une entreprise ?', note:'Regardez 1 courte pub pour débloquer l’analyse et le Saju complet.' },
      de: { title:'Geschäft Saju & Vollständige Analyse', lbl:'Schreibe deine Geschäftsfrage oder wähle unten (Pflicht)', ph:'Z. B.: Ist dieses Jahr gut für eine Gründung?', note:'Nach 1 kurzen Anzeige sind Beratung & vollständiges Saju frei.' },
      th: { title:'ดวงธุรกิจและสี่เสาฉบับเต็ม', lbl:'พิมพ์คำถามธุรกิจหรือกดคำถามด้านล่าง (จำเป็น)', ph:'เช่น ปีนี้เหมาะกับการเริ่มธุรกิจใหม่ไหม?', note:'ดูโฆษณา 1 ครั้งเพื่อปลดล็อกคำปรึกษาธุรกิจและสี่เสาฉบับเต็มฟรี' },
      vi: { title:'Kinh Doanh Tứ Trụ & Phân Tích Chi Tiết', lbl:'Nhập băn khoăn kinh doanh hoặc chọn bên dưới (Bắt buộc)', ph:'Ví dụ: Năm nay có nên khởi nghiệp không?', note:'Xem 1 quảng cáo ngắn để mở miễn phí tư vấn kinh doanh và Tứ Trụ.' },
      id: { title:'Bisnis Saju & Bacaan Lengkap', lbl:'Tulis pertanyaan bisnis atau pilih saran di bawah (Wajib)', ph:'Misal: Apakah tahun ini baik untuk memulai bisnis?', note:'Tonton 1 iklan singkat untuk membuka konsultasi bisnis & Saju lengkap.' }
    },
    career: {
      ko: { title:'백호 산신령 직업사주 & 상세 종합사주', lbl:'직업 고민을 적거나 아래 추천 질문을 눌러 주세요 (필수)', ph:'예: 올해 취업운은 어떻고 언제 기회가 찾아올까요?', note:'광고 1회 시청 후 직업 집중 상담과 상세 종합사주를 무료로 확인하세요.' },
      en: { title:'White Tiger Career & Full Saju', lbl:'Write your career question or tap below (Required)', ph:'e.g. How is my job-hunting luck this year?', note:'Watch 1 short ad to unlock Career consultation & full Saju for free.' },
      ja: { title:'白虎山神の職業四柱推命＆総合鑑定', lbl:'仕事のお悩みを入力するか下から選んでください（必須）', ph:'例：今年の就職運はどうですか？', note:'広告を1回視聴すると仕事相談と総合鑑定を無料で確認できます。' },
      'zh-CN': { title:'白虎山神事业八字与综合详批', lbl:'请填写职场烦恼或点击下方提问（必填）', ph:'例：今年求职运势如何？', note:'观看1次广告后即可免费查看事业解析与完整综合八字。' },
      'zh-TW': { title:'白虎山神事業八字與綜合詳批', lbl:'請填寫職場煩惱或點擊下方提問（必填）', ph:'例：今年求職運勢如何？', note:'觀看1次廣告後即可免費查看事業解析與完整綜合八字。' },
      es: { title:'Carrera del Tigre Blanco y Saju Completo', lbl:'Escribe tu pregunta laboral o elige abajo (Obligatorio)', ph:'Ej: ¿Cómo está mi suerte laboral este año?', note:'Mira 1 anuncio cortos para ver la consulta y Saju completo gratis.' },
      pt: { title:'Carreira do Tigre Branco e Saju Completo', lbl:'Escreva sua dúvida profissional ou toque abaixo (Obrigatório)', ph:'Ex: Como está minha sorte para emprego este ano?', note:'Assista 1 anúncio curtos para liberar a consulta e Saju completo grátis.' },
      fr: { title:'Carrière du Tigre Blanc et Saju Complet', lbl:'Écrivez votre question pro ou choisissez ci-dessous (Requis)', ph:'Ex : Quelle est ma chance de trouver un emploi ?', note:'Regardez 1 courte pub pour débloquer l’analyse et le Saju complet.' },
      de: { title:'Weißer Tiger Karriere & Vollständiges Saju', lbl:'Schreibe deine Karrierefrage oder wähle unten (Pflicht)', ph:'Z. B.: Wie stehen meine Jobchancen dieses Jahr?', note:'Nach 1 kurzen Anzeige sind Beratung & vollständiges Saju frei.' },
      th: { title:'ดวงการงานพยัคฆ์ขาวและสี่เสาฉบับเต็ม', lbl:'พิมพ์คำถามการงานหรือกดคำถามด้านล่าง (จำเป็น)', ph:'เช่น ปีนี้ดวงหางานเป็นอย่างไร?', note:'ดูโฆษณา 1 ครั้งเพื่อปลดล็อกคำปรึกษาการงานและสี่เสาฉบับเต็มฟรี' },
      vi: { title:'Sự Nghiệp Bạch Hổ & Tứ Trụ Chi Tiết', lbl:'Nhập băn khoăn công việc hoặc chọn bên dưới (Bắt buộc)', ph:'Ví dụ: Năm nay vận xin việc thế nào?', note:'Xem 1 quảng cáo ngắn để mở miễn phí tư vấn sự nghiệp và Tứ Trụ.' },
      id: { title:'Karier Harimau Putih & Saju Lengkap', lbl:'Tulis pertanyaan karier atau pilih saran di bawah (Wajib)', ph:'Misal: Bagaimana peluang kerja tahun ini?', note:'Tonton 1 iklan singkat untuk membuka konsultasi karier & Saju lengkap.' }
    },
    wealth: {
      ko: { title:'황금 용왕 재물사주 & 상세 종합사주', lbl:'재물 고민을 적거나 아래 추천 질문을 눌러 주세요 (필수)', ph:'예: 올해 저의 재물운은 어떻게 흘러갈까요?', note:'광고 1회 시청 후 재물 집중 상담과 상세 종합사주를 무료로 확인하세요.' },
      en: { title:'Golden Dragon Wealth & Full Saju', lbl:'Write your money question or tap below (Required)', ph:'e.g. How will my wealth luck flow this year?', note:'Watch 1 short ad to unlock Wealth consultation & full Saju for free.' },
      ja: { title:'黄金龍王の金運四柱推命＆総合鑑定', lbl:'金運のお悩みを入力するか下から選んでください（必須）', ph:'例：今年の私の金運はどのように流れますか？', note:'広告を1回視聴すると金運相談と総合鑑定を無料で確認できます。' },
      'zh-CN': { title:'黄金龙王财运八字与综合详批', lbl:'请填写财运烦恼或点击下方提问（必填）', ph:'例：今年我的财运会如何走向？', note:'观看1次广告后即可免费查看财运解析与完整综合八字。' },
      'zh-TW': { title:'黃金龍王財運八字與綜合詳批', lbl:'請填寫財運煩惱或點擊下方提問（必填）', ph:'例：今年我的財運會如何走向？', note:'觀看1次廣告後即可免費查看財運解析與完整綜合八字。' },
      es: { title:'Riqueza del Dragón Dorado y Saju Completo', lbl:'Escribe tu pregunta de dinero o elige abajo (Obligatorio)', ph:'Ej: ¿Cómo fluirá mi suerte financiera este año?', note:'Mira 1 anuncio cortos para ver la consulta y Saju completo gratis.' },
      pt: { title:'Riqueza do Dragão Dourado e Saju Completo', lbl:'Escreva sua dúvida financeira ou toque abaixo (Obrigatório)', ph:'Ex: Como vai fluir minha sorte financeira este ano?', note:'Assista 1 anúncio curtos para liberar a consulta e Saju completo grátis.' },
      fr: { title:'Richesse du Dragon Doré et Saju Complet', lbl:'Écrivez votre question financière ou choisissez ci-dessous (Requis)', ph:'Ex : Comment ma chance financière évoluera-t-elle cette année ?', note:'Regardez 1 courte pub pour débloquer l’analyse et le Saju complet.' },
      de: { title:'Goldener Drache Vermögen & Vollständiges Saju', lbl:'Schreibe deine Geldfrage oder wähle unten (Pflicht)', ph:'Z. B.: Wie entwickelt sich mein Geldglück dieses Jahr?', note:'Nach 1 kurzen Anzeige sind Beratung & vollständiges Saju frei.' },
      th: { title:'ดวงการเงินราชามังกรทองและสี่เสาฉบับเต็ม', lbl:'พิมพ์คำถามการเงินหรือกดคำถามด้านล่าง (จำเป็น)', ph:'เช่น ปีนี้ดวงการเงินของฉันจะไหลไปทางไหน?', note:'ดูโฆษณา 1 ครั้งเพื่อปลดล็อกคำปรึกษาการเงินและสี่เสาฉบับเต็มฟรี' },
      vi: { title:'Tài Lộc Long Vương Hoàng Kim & Tứ Trụ', lbl:'Nhập băn khoăn tài chính hoặc chọn bên dưới (Bắt buộc)', ph:'Ví dụ: Tài lộc năm nay của tôi sẽ diễn biến thế nào?', note:'Xem 1 quảng cáo ngắn để mở miễn phí tư vấn tài lộc và Tứ Trụ.' },
      id: { title:'Rezeki Naga Emas & Saju Lengkap', lbl:'Tulis pertanyaan keuangan atau pilih saran di bawah (Wajib)', ph:'Misal: Bagaimana aliran rezeki saya tahun ini?', note:'Tonton 1 iklan singkat untuk membuka konsultasi rezeki & Saju lengkap.' }
    },
    love: {
      ko: { title:'달빛 선녀 연애사주 & 상세 종합사주', lbl:'연애 고민을 적거나 아래 추천 질문을 눌러 주세요 (필수)', ph:'예: 올해 새로운 인연을 만날 수 있을까요?', note:'광고 1회 시청 후 연애 집중 상담과 상세 종합사주를 무료로 확인하세요.' },
      en: { title:'Moonlight Fairy Love Reading & Full Saju', lbl:'Write your love question or tap a suggestion below (Required)', ph:'e.g. Will I meet someone new this year?', note:'Watch 1 short ad to unlock your Love consultation & full Saju for free.' },
      ja: { title:'月光仙女の恋愛四柱推命＆総合鑑定', lbl:'恋愛のお悩みを入力するか下の質問を選んでください（必須）', ph:'例：今年、新しい出会いはありますか？', note:'広告を1回視聴すると恋愛相談と総合鑑定を無料で確認できます。' },
      'zh-CN': { title:'月光仙女恋爱八字与综合详批', lbl:'请填写感情烦恼或点击下方推荐提问（必填）', ph:'例：今年能遇到新的缘分吗？', note:'观看1次广告后即可免费查看恋爱解析与完整综合八字。' },
      'zh-TW': { title:'月光仙女戀愛八字與綜合詳批', lbl:'請填寫感情煩惱或點擊下方推薦提問（必填）', ph:'例：今年能遇到新的緣分嗎？', note:'觀看1次廣告後即可免費查看戀愛解析與完整綜合八字。' },
      es: { title:'Amor del Hada Lunar y Saju Completo', lbl:'Escribe tu pregunta de amor o elige una sugerencia (Obligatorio)', ph:'Ej: ¿Conoceré a alguien nuevo este año?', note:'Mira 1 anuncio cortos para ver tu consulta de amor y Saju completo gratis.' },
      pt: { title:'Amor da Fada Lunar e Saju Completo', lbl:'Escreva sua dúvida amorosa ou toque numa sugestão (Obrigatório)', ph:'Ex: Vou conhecer alguém novo este ano?', note:'Assista 1 anúncio curtos para liberar consulta de amor e Saju completo grátis.' },
      fr: { title:'Amour de la Fée Lunaire et Saju Complet', lbl:'Écrivez votre question d’amour ou choisissez ci-dessous (Requis)', ph:'Ex : Vais-je faire une nouvelle rencontre cette année ?', note:'Regardez 1 courte pub pour débloquer l’analyse amour et Saju complet.' },
      de: { title:'Mondfee Liebe & Vollständiges Saju', lbl:'Schreibe deine Liebesfrage oder wähle einen Vorschlag (Pflicht)', ph:'Z. B.: Lerne ich dieses Jahr jemand Neuen kennen?', note:'Nach 2 kurzen Werbeanzeigen sind Liebesberatung & vollständiges Saju frei.' },
      th: { title:'ดวงความรักนางฟ้าแสงจันทร์และสี่เสาฉบับเต็ม', lbl:'พิมพ์คำถามความรักหรือกดคำถามแนะนำด้านล่าง (จำเป็น)', ph:'เช่น ปีนี้มีโอกาสเจอคนใหม่ไหม?', note:'ดูโฆษณา 1 ครั้งเพื่อปลดล็อกคำปรึกษาความรักและสี่เสาฉบับเต็มฟรี' },
      vi: { title:'Tình Duyên Tiên Ánh Trăng & Tứ Trụ Chi Tiết', lbl:'Nhập băn khoăn tình cảm hoặc chọn gợi ý bên dưới (Bắt buộc)', ph:'Ví dụ: Năm nay tôi có thể gặp nhân duyên mới không?', note:'Xem 1 quảng cáo ngắn để mở miễn phí tư vấn tình yêu và Tứ Trụ chi tiết.' },
      id: { title:'Ramalan Cinta Peri Bulan & Saju Lengkap', lbl:'Tulis pertanyaan cinta atau pilih saran di bawah (Wajib)', ph:'Misal: Apakah tahun ini saya bisa bertemu orang baru?', note:'Tonton 1 iklan singkat untuk membuka konsultasi cinta & Saju lengkap gratis.' }
    },
    reunion: {
      ko: { title:'천년 구미호 재회사주 & 상세 종합사주', lbl:'재회 고민을 적거나 아래 추천 질문을 눌러 주세요 (필수)', ph:'예: 헤어진 연인과 다시 만날 수 있을까요?', note:'광고 1회 시청 후 재회 집중 상담과 상세 종합사주를 무료로 확인하세요.' },
      en: { title:'Nine-Tail Fox Reunion & Full Saju', lbl:'Write your reunion question or tap below (Required)', ph:'e.g. Could my ex and I get back together?', note:'Watch 1 short ad to unlock Reunion consultation & full Saju for free.' },
      ja: { title:'千年九尾狐の復縁四柱推命＆総合鑑定', lbl:'復縁のお悩みを入力するか下から選んでください（必須）', ph:'例：別れた恋人とまた会えるでしょうか？', note:'広告を1回視聴すると復縁相談と総合鑑定を無料で確認できます。' },
      'zh-CN': { title:'千年九尾狐复合八字与综合详批', lbl:'请填写复合烦恼或点击下方提问（必填）', ph:'例：我和前任还能再见面吗？', note:'观看1次广告后即可免费查看复合解析与完整综合八字。' },
      'zh-TW': { title:'千年九尾狐復合八字與綜合詳批', lbl:'請填寫復合煩惱或點擊下方提問（必填）', ph:'例：我和前任還能再見面嗎？', note:'觀看1次廣告後即可免費查看復合解析與完整綜合八字。' },
      es: { title:'Reencuentro del Zorro y Saju Completo', lbl:'Escribe tu pregunta o elige abajo (Obligatorio)', ph:'Ej: ¿Podré volver a verme con mi ex pareja?', note:'Mira 1 anuncio cortos para ver la consulta y Saju completo gratis.' },
      pt: { title:'Reconciliação da Raposa e Saju Completo', lbl:'Escreva sua dúvida ou toque abaixo (Obrigatório)', ph:'Ex: Posso voltar a ficar com meu ex?', note:'Assista 1 anúncio curtos para liberar a consulta e Saju completo grátis.' },
      fr: { title:'Retrouvailles du Renard et Saju Complet', lbl:'Écrivez votre question ou choisissez ci-dessous (Requis)', ph:'Ex : Pourrai-je retrouver mon ex ?', note:'Regardez 1 courte pub pour débloquer l’analyse et le Saju complet.' },
      de: { title:'Wiedersehen des Fuchses & Vollständiges Saju', lbl:'Schreibe deine Frage oder wähle unten (Pflicht)', ph:'Z. B.: Kann ich wieder mit meinem Ex zusammenkommen?', note:'Nach 1 kurzen Anzeige sind Beratung & vollständiges Saju frei.' },
      th: { title:'ดวงคืนดีจิ้งจอกเก้าหางและสี่เสาฉบับเต็ม', lbl:'พิมพ์คำถามคืนดีหรือกดคำถามด้านล่าง (จำเป็น)', ph:'เช่น ฉันจะได้กลับมาเจอกับแฟนเก่าไหม?', note:'ดูโฆษณา 1 ครั้งเพื่อปลดล็อกคำปรึกษาคืนดีและสี่เสาฉบับเต็มฟรี' },
      vi: { title:'Tái Hợp Hồ Ly & Tứ Trụ Chi Tiết', lbl:'Nhập băn khoăn hoặc chọn gợi ý bên dưới (Bắt buộc)', ph:'Ví dụ: Tôi và người yêu cũ có thể gặp lại nhau không?', note:'Xem 1 quảng cáo ngắn để mở miễn phí tư vấn tái hợp và Tứ Trụ.' },
      id: { title:'Balikan Rubah Ekor Sembilan & Saju Lengkap', lbl:'Tulis pertanyaan atau pilih saran di bawah (Wajib)', ph:'Misal: Bisakah saya kembali bersama mantan?', note:'Tonton 1 iklan singkat untuk membuka konsultasi balikan & Saju lengkap.' }
    }
  };

  function getSajuAdCount() {
    try { return Math.min(2, Math.max(0, parseInt(localStorage.getItem('ksd_full_saju_ad_cnt') || '0', 10))); } catch (e) { return 0; }
  }
  function setSajuAdCount(n) {
    try { localStorage.setItem('ksd_full_saju_ad_cnt', String(Math.min(2, Math.max(0, n)))); } catch (e) {}
  }

  function buildConcernSection(concernText, res, tx) {
    if (lang() !== 'ko' && window.KSD_CAT_I18N && typeof window.KSD_CAT_I18N.render === 'function') {
      var _ci = window.KSD_CAT_I18N.render(window.KSD_LAST_CAT, res, concernText, lang());
      if (_ci) return _ci;
    }
    if (!concernText || !concernText.trim()) return '';
    // Read ACTUAL ManseryeokEngine v2.0.0 output fields (text/hanja/elements array/yinYang/luckNow/relations)
    var dayObj = (res && res.pillars && res.pillars.day) || {};
    var yrObj  = (res && res.pillars && res.pillars.year) || {};
    var moObj  = (res && res.pillars && res.pillars.month) || {};
    var hrObj  = (res && res.pillars && res.pillars.hour) || {};
    var p = dayObj.text ? (dayObj.text + (dayObj.hanja ? '(' + dayObj.hanja + ')' : '')) : '원국 기준';
    var elems = (res && Array.isArray(res.elements)) ? res.elements.slice() : [];
    elems.sort(function (a, b) { return (b.count || 0) - (a.count || 0); });
    var domEl = elems.length ? (elems[0].ko + '(' + elems[0].han + ' ' + elems[0].count + '개)') : '';
    var weakEl = elems.length ? (elems[elems.length - 1].ko + '(' + elems[elems.length - 1].han + ' ' + elems[elems.length - 1].count + '개)') : '';
    var yyTxt = (res && res.yinYang) ? ('양 ' + res.yinYang.yang + ' / 음 ' + res.yinYang.yin) : '';
    var seunTxt = (res && res.luckNow && res.luckNow.seun && res.luckNow.seun.text) ? res.luckNow.seun.text : '';
    var wolunTxt = (res && res.luckNow && res.luckNow.wolun && res.luckNow.wolun.text) ? res.luckNow.wolun.text : '';
    var relTxt = (res && res.relations && res.relations.length) ? res.relations.join(', ') : '큰 충돌 없이 비교적 차분하게 흐르는 구조';

    // Pull rich real 명리학 DB insight if available
    var MDB = window.MYEONGRI_DB || null;
    var iljuInfo = (MDB && MDB.ILJU_60 && dayObj.hanja && MDB.ILJU_60[dayObj.hanja]) ? MDB.ILJU_60[dayObj.hanja] : null;
    var strength = (MDB && MDB.analyzeStrength && res && res.ok) ? MDB.analyzeStrength(res) : null;
    var yongshin = (MDB && MDB.suggestYongshin && res && res.ok) ? MDB.suggestYongshin(res, strength) : null;
    var strengthTxt = strength && strength.label ? strength.label : '';
    var yongTxt = yongshin && yongshin.primary ? yongshin.primary : '';

    var pillarLine = '연주 ' + (yrObj.text || '-') + ' · 월주 ' + (moObj.text || '-') + ' · 일주 ' + p + (hrObj.text ? (' · 시주 ' + hrObj.text) : ' · 시주 미입력');

    if (window.KSD_LAST_CAT === 'love') {
      var lq = LOVE_Q_I18N[lang()] || LOVE_Q_I18N.en;
      var qLow = (concernText || '').toLowerCase();
      var sec1 = '', sec2 = '', sec3 = '', sec4 = '', sec5 = '';

      if (/새로운|인연|new|新|新しい|nuevo|novo|nouvelle|neuen|คนใหม่|nhân duyên|orang baru/.test(qLow)) {
        sec1 = '지금 질문하신 ‘올해 새로운 인연’의 흐름은 억지로 모임을 넓히기보다, 내 일주 ' + p + '의 리듬과 잘 맞는 자연스러운 일상 접점에서 대화의 문이 열리기 쉬운 시기입니다. 특히 ' + (seunTxt ? ('올해 세운(' + seunTxt + ')') : '올해의 기운') + '은 가벼운 호기심이 서서히 편안한 호감으로 이어지는 흐름을 보입니다. 다만 인연이 언제 어디서 확정적으로 찾아온다고 단정할 수는 없으며, 내 컨디션과 마음의 여유가 열려 있을 때 좋은 기회를 더 잘 알아볼 수 있습니다.';
        sec2 = '사주 원국(' + pillarLine + ')에서 ' + (domEl ? ('가장 강하게 작동하는 기운은 ' + domEl + '이고, 보완이 필요한 기운은 ' + weakEl + '입니다. ') : '오행의 균형을 살피면 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '연애에서도 첫눈에 강하게 타오르는 관계보다는, 말투·약속 시간·배려 방식이 일관되고 내 속도를 존중해 주는 사람에게 마음이 안정적으로 열리기 쉽습니다.';
        sec3 = '인연이 연결되기 쉬운 통로는 크게 세 가지입니다. ① 기존 지인이나 친구의 가벼운 소개, ② 취미·운동·배움처럼 공통 주제가 있는 자리, ③ 일이나 생활 동선에서 두세 번 자연스럽게 마주치는 관계입니다. ' + (wolunTxt ? ('가까운 월운(' + wolunTxt + ')에서는 ') : '가까운 시기에는 ') + '큰 결심보다 30분~1시간 정도의 가벼운 커피나 대화로 상대의 온도를 편안하게 살펴보는 것이 부담을 줄여 줍니다.';
        sec4 = '조심할 패턴은 ‘괜찮아 보이는데’ 하고 혼자 빠르게 기대치를 끌어올리거나, 반대로 과거의 상처 때문에 시작도 전에 문을 닫는 극단적인 반응입니다. ' + (relTxt ? ('현재 원국의 합·충 특징(' + relTxt + ')을 감안하면 ') : '') + '상대의 짧은 답장이나 한 번의 일정 변경에 곧바로 결론을 내리기보다, 최소 두세 번의 일관된 행동을 보고 천천히 판단하세요.';
        sec5 = '1) 소개·모임을 무리하게 늘리지 말고, 내가 편안하게 웃을 수 있는 환경 한두 곳을 꾸준히 유지하세요.\n2) 첫 만남에서 상대를 평가하거나 나를 과하게 꾸미기보다, 평소 생활 리듬과 가치관을 편하게 나누는 대화 2~3개만 준비해 보세요.\n3) 호감이 생겨도 연락 빈도와 만나는 속도는 ‘서로 부담 없는 선’으로 조절하고, 3~4주 동안의 편안함을 기준으로 다음 단계를 결정해 보세요.';
      } else if (/좋아하는|연인|crush|like|好き|喜欢|喜歡|gusta|gosto|plaît|schwarm|แอบชอบ|người mình thích|suka/.test(qLow)) {
        sec1 = '좋아하는 사람과 연인으로 이어질 수 있을지는 상대의 속마음을 미리 단정해서는 알 수 없습니다. 대신 내 일주 ' + p + '와 현재 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '운의 흐름') + '을 기준으로 보면, 한 번의 큰 고백이나 감정 쏟아붓기보다 부담 없는 접점을 차곡차곡 쌓으며 상대의 반응을 확인하는 방식이 훨씬 유리하게 작용합니다.';
        sec2 = '원국(' + pillarLine + ')에서 ' + (domEl ? (domEl + ' 기운이 강하고 ' + weakEl + ' 기운을 보완하는 구조라 ') : '타고난 성향상 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '마음이 깊어질수록 혼자 머릿속으로 시나리오를 반복하거나 말 한마디에 의미를 크게 부여하기 쉽습니다. 이럴수록 내 감정의 속도를 한 박자만 늦추면 상대가 편하게 다가올 공간이 생깁니다.';
        sec3 = '가까워지기 좋은 흐름은 ‘공통의 관심사 → 가벼운 질문 → 짧은 만남 제안’ 순서입니다. 상대가 대화에 성의 있게 답하는지, 먼저 질문을 던지는지, 일정이 안 맞을 때 대안 날짜를 제시하는지 같은 현실적인 신호를 차분히 관찰하세요. ' + (wolunTxt ? ('현재 월운(' + wolunTxt + ')은 ') : '요즘 흐름은 ') + '감정 압박을 낮춘 담백한 태도에서 호감도가 자연스럽게 올라가기 좋습니다.';
        sec4 = '가장 주의할 점은 답장 시간이나 작은 표정만으로 상대 마음을 부정적·긍정적으로 확정하는 것입니다. 사람은 각자의 바쁨과 사정이 있습니다. 또한 내 마음을 숨긴 채 과도하게 맞추기만 하면 나중에는 지쳐서 급하게 정리하고 싶어질 수 있으니, 내 편안함도 함께 지키세요.';
        sec5 = '1) 오늘 당장 무거운 고백 대신, 상대가 가볍게 답할 수 있는 안부나 관심사 질문 한 줄로 분위기를 열어 보세요.\n2) 상대가 2~3회 연속으로 긍정적인 반응과 시간 배려를 보일 때, 부담 없는 식사나 커피 한 번을 제안해 보세요.\n3) 만약 반응이 미지근하더라도 내 가치를 깎아내리지 말고, 한 발짝 물러나 상대가 스스로 다가올 여지를 남겨 두세요.';
      } else if (/이상형|맞는|type|suit|タイプ|理想型|ideal|correspond|passt|อุดมคติ|mẫu người|cocok/.test(qLow)) {
        sec1 = '일주 ' + p + '의 구조로 볼 때, 당신에게 잘 맞는 사람은 단순히 조건이 화려하거나 첫인상이 강렬한 사람이 아니라, 함께 있을 때 어깨의 힘이 풀리고 내 원래 리듬이 살아나는 사람입니다. ' + (weakEl ? ('특히 사주에서 보완이 필요한 ' + weakEl + ' 기운을 부드럽게 채워 주는 성향과 ') : '내 기질과 서로 균형을 이루는 성향과 ') + '만났을 때 오래 편안함이 유지되기 쉽습니다.';
        sec2 = '원국(' + pillarLine + ')과 음양(' + (yyTxt || '균형 참고') + ') 흐름을 보면 ' + (domEl ? (domEl + ' 에너지가 중심에 자리해 ') : '타고난 에너지가 분명해 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '감정 기복이 과하게 크거나 말과 행동이 자주 다른 사람과는 피로도가 빨리 쌓일 수 있습니다. 반대로 약속·연락·돈·시간에 대해 기준이 투명한 사람에게 깊은 신뢰를 느끼게 됩니다.';
        sec3 = '당신과 시너지가 좋은 이상형의 핵심 특징은 세 가지입니다. ① 내 이야기를 끝까지 듣고 감정을 함부로 단정하지 않는 사람, ② 갈등이 생겨도 회피하거나 소리 높이지 않고 차분히 조율하는 사람, ③ 각자의 일과 취미를 존중하면서도 중요한 순간에는 편이 되어 주는 사람입니다.';
        sec4 = '주의할 점은 ‘초반의 설렘’을 ‘잘 맞는 인연’으로 착각하는 것입니다. 강한 긴장감이나 밀당이 자극적으로 느껴질 수 있지만, 실제로 오래 가는 관계는 대화 후 마음이 편안하고 스스로가 조금 더 나은 사람이 된 느낌이 드는 쪽입니다.';
        sec5 = '1) 이상형 조건을 10가지 적는 대신 ‘이것만큼은 꼭 맞았으면 하는 태도 3가지’를 정해 보세요.\n2) 만남 초기에는 호감도뿐 아니라, 피곤할 때·바쁠 때·의견이 다를 때 상대의 말투가 어떻게 변하는지 살펴보세요.\n3) 상대와 있을 때 내가 과하게 눈치를 보거나 계속 증명하려 애쓰고 있다면, 그 관계의 속도를 한 단계 늦춰 보세요.';
      } else if (/지금|오래|long|長く|长久|長久|durar|tempo|durée|langfristig|นาน|lâu dài|bertahan/.test(qLow)) {
        sec1 = '지금 만나는 사람과 오래 함께할 수 있을지는 미래를 단정해 답할 수 있는 문제가 아니라, 두 사람이 지금 어떤 방식으로 대화하고 신뢰를 쌓아가느냐에 달려 있습니다. 일주 ' + p + '의 관점에서 보면, 작은 오해를 제때 풀고 서로의 일상을 존중하는 습관만 자리 잡혀도 관계의 지속력이 크게 올라가는 구조입니다.';
        sec2 = '원국(' + pillarLine + ')에서 ' + (domEl ? (domEl + ' 기운이 강해 ') : '타고난 성향상 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '상대를 배려하느라 내 서운함을 속에 삼켰다가 한꺼번에 터뜨리거나, 반대로 내 기준대로 해 주길 은근히 기대하는 순간이 오기 쉽습니다. 이런 패턴을 미리 알아두는 것만으로도 불필요한 다툼이 크게 줄어듭니다.';
        sec3 = '관계가 길게 이어지는 신호는 분명합니다. 사소한 약속을 지키는지, 문제가 생겼을 때 ‘누가 잘못했나’보다 ‘어떻게 풀까’를 먼저 말하는지, 함께 있을 때 침묵이 어색하지 않은지 살펴보세요. ' + (seunTxt ? ('올해 세운(' + seunTxt + ')과 월운(' + (wolunTxt || '현재 흐름') + ')은 ') : '현재 운의 흐름은 ') + '화려한 이벤트보다 현실적인 생활 리듬과 신뢰를 다지기에 알맞은 시기입니다.';
        sec4 = '조심해야 할 점은 상대의 마음을 시험하거나, 서운함을 말로 설명하지 않고 행동으로 알아채 주길 바라는 것입니다. 오래 가는 커플도 생각이 완전히 같지는 않으며, 다른 부분을 부드럽게 번역해 주는 대화가 관계의 수명을 결정합니다.';
        sec5 = '1) 서운한 일이 생기면 “왜 항상 그래?” 대신 “나는 그때 조금 서운했고, 다음엔 이렇게 해 주면 좋겠어”라고 구체적으로 말해 보세요.\n2) 한 달에 한 번은 일상 잡담을 벗어나 서로의 고민과 앞으로 바라는 생활 모습을 편안하게 점검해 보세요.\n3) 연애가 내 삶의 전부가 되지 않도록 각자의 취미·건강·휴식 시간도 균형 있게 유지하세요.';
      } else if (/결혼|marriage|結婚|婚姻|matrimonio|casamento|mariage|heirats|แต่งงาน|hôn nhân|pernikahan/.test(qLow)) {
        sec1 = '결혼운은 “딱 몇 월 며칠에 결혼한다”처럼 확정적으로 정해져 있지 않습니다. 대신 일주 ' + p + '의 타고난 흐름과 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '연도별 운세') + '·대운이 맞물리며 현실적인 안정감과 마음의 준비가 동시에 무르익을 때 자연스럽게 문이 열리기 쉽습니다.';
        sec2 = '원국(' + pillarLine + ')에서 ' + (domEl ? ('강한 ' + domEl + ' 기운과 보완이 필요한 ' + weakEl + ' 기운을 보면 ') : '오행 구성을 살피면 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '단기적인 열정만 보고 급하게 결정하기보다, 경제 관념·가족에 대한 태도·갈등 해결 방식이 잘 맞는 사람과 함께할 때 결혼 후 안정감과 만족도가 훨씬 높게 나타나는 편입니다.';
        sec3 = '결혼을 앞당기거나 좋은 결실을 맺는 시기에는 공통적으로 ‘일과 생활의 기반이 정리되는 느낌’과 ‘함께 있으면 일상이 편해지는 상대’가 겹칩니다. ' + (relTxt ? ('원국의 합·충 특징(' + relTxt + ')상 ') : '') + '급하게 날짜나 조건을 맞추기보다 6개월~1년 이상 사계절을 함께 보내며 서로의 현실적인 모습을 확인하는 과정이 큰 도움이 됩니다.';
        sec4 = '조심할 패턴은 주변의 결혼 소식이나 나이에 떠밀려 내 기준을 낮추는 것입니다. 결혼은 시작보다 이후의 일상이 훨씬 긴 만큼, ‘지금 외롭지 않기 위해’가 아니라 ‘앞으로 힘든 날에도 함께 웃고 대화할 수 있는 사람인가’를 기준으로 보셔야 합니다.';
        sec5 = '1) 결혼에서 내가 가장 중요하게 생각하는 현실 조건 3가지(생활 습관·돈 관리·가족 거리감)를 미리 정리해 두세요.\n2) 현재 만나는 분이 있다면 가볍고 편안한 자리에서 서로가 그리는 3~5년 뒤의 일상 모습을 나눠 보세요.\n3) 아직 인연이 없더라도 내 건강·자산·생활 기반을 다지는 시간이 곧 좋은 결혼운을 맞이하는 가장 빠른 준비입니다.';
      } else {
        sec1 = '적어 주신 고민은 일주 ' + p + '의 흐름과 현재 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '시기적 기운') + '을 함께 살펴보면, 조급하게 결론을 내리기보다 관계의 리듬과 내 마음을 차분히 정리해 가는 방향이 훨씬 유리합니다. 상대방의 속마음이나 미래를 확정적으로 단정할 수는 없지만, 내가 선택할 수 있는 가장 편안하고 건강한 방향은 분명히 있습니다.';
        sec2 = '원국(' + pillarLine + ')에서 ' + (domEl ? ('강하게 흐르는 기운은 ' + domEl + ', 채워 주면 좋은 기운은 ' + weakEl + '입니다. ') : '') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '감정이 흔들릴 때일수록 한 걸음 뒤에서 사실과 해석을 나눠 보면 훨씬 안정적인 판단을 할 수 있습니다.';
        sec3 = '지금 관계의 핵심은 ‘속도 조절’과 ‘명확한 표현’입니다. ' + (wolunTxt ? ('가까운 월운(' + wolunTxt + ')에서는 ') : '가까운 시기에는 ') + '무리한 압박이나 시험보다 솔직하고 부드러운 대화 한 번이 오해를 줄여 줍니다.';
        sec4 = '혼자 상상으로 결론을 앞당기거나, 나를 지나치게 낮추며 맞추는 습관은 장기적으로 지치게 만듭니다. 내 편안함과 존중을 함께 지키는 선에서 움직이세요.';
        sec5 = '1) 지금 가장 궁금한 핵심 한 문장만 추려 대화의 출발점으로 삼아 보세요.\n2) 상대의 말보다 2~4주 동안 반복되는 행동과 배려의 일관성을 기준으로 판단해 보세요.\n3) 큰 결정은 피곤한 밤보다 마음이 차분한 낮에 다시 확인한 뒤 내려 보세요.';
      }

      var box = function (head, body, accent) {
        return '<div class="ksd-ef-sec" style="border:1px solid ' + (accent ? 'rgba(245,197,66,.50)' : 'rgba(232,213,163,.22)') + ';' +
          'background:' + (accent ? 'rgba(245,197,66,.07)' : '#101423') + ';border-radius:12px;padding:14px;margin-top:12px;">' +
          '<div class="ksd-ef-sech" style="color:' + (accent ? '#F5C542' : '#E8D5A3') + ';font-weight:800;font-size:15px;margin-bottom:6px;">' + head + '</div>' +
          '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14px;line-height:1.72;white-space:pre-line;">' + body + '</div></div>';
      };

      var basis = '• 사주 원국: ' + pillarLine +
        (domEl ? ('\n• 강한 오행: ' + domEl + '  /  보완 오행: ' + weakEl) : '') +
        (yyTxt ? ('\n• 음양 균형: ' + yyTxt) : '') +
        (strengthTxt ? ('\n• 신강·신약: ' + strengthTxt) : '') +
        (yongTxt ? ('\n• 참고 용신: ' + yongTxt) : '') +
        (seunTxt ? ('\n• 현재 세운: ' + seunTxt + (wolunTxt ? ('  /  월운: ' + wolunTxt) : '')) : '');

      return box('🌙 달빛 선녀 질문 맞춤 진단', '“' + concernText.trim().replace(/</g, '&lt;') + '”\n\n' + sec1, true) +
        box('📜 실제 만세력 계산 근거', basis, false) +
        box('1. 타고난 연애 성향과 기질', sec2, false) +
        box('2. 인연·관계 흐름과 시기 조언', sec3, false) +
        box('3. 꼭 조심해야 할 연애 패턴', sec4, false) +
        box('4. 바로 써먹는 현실 실천 전략 3가지', sec5, false) +
        '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);color:rgba(232,213,163,.78);font-size:12px;line-height:1.5;">※ ' + lq.note + '</div>';
    }

    if (window.KSD_LAST_CAT === 'reunion') {
      var rq = REUNION_Q_I18N[lang()] || REUNION_Q_I18N.en;
      var qR = (concernText || '').toLowerCase();
      var r1 = '', r2 = '', r3 = '', r4 = '', r5 = '';

      if (/먼저|연락해도|first|先に|先主动|先主動|primero|primeiro|premier|zuerst|ก่อน|trước|duluan/.test(qR)) {
        r1 = '먼저 연락해도 괜찮을지는 상대의 마음을 예측해서 정할 수 없지만, 내 일주 ' + p + '와 현재 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '운의 흐름') + ' 기준에서는 ‘감정이 담긴 긴 해명’이 아닌 ‘부담 없는 짧은 안부’라면 무리가 적습니다. 다만 답장이 없거나 짧더라도 상처받지 않을 만큼 내 마음이 가라앉았는지 먼저 점검해 보세요.';
        r2 = '원국(' + pillarLine + ')에서 ' + (domEl ? (domEl + ' 기운이 중심에 있고 ' + weakEl + ' 기운을 보완하는 구조라 ') : '타고난 성향상 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '마음이 흔들릴 때 급히 관계를 확인하려 들거나, 반대로 너무 차갑게 눌러 담는 경향이 생기기 쉽습니다. 연락 전 내 호흡을 차분히 정리하는 것만으로도 대화의 인상이 완전히 달라집니다.';
        r3 = '상대방의 부담을 낮추는 첫 연락은 세 가지 조건을 갖추면 좋습니다. ① 사과·설득·재회 요구를 빼고 1~2문장으로 짧게 쓰기, ② 답장을 강요하지 않는 열린 문장으로 마무리하기, ③ 밤늦은 시간 대신 낮 시간대에 보내기. ' + (wolunTxt ? ('가까운 월운(' + wolunTxt + ')에서는 ') : '가까운 시기에는 ') + '가볍고 예의 있는 온도가 유리합니다.';
        r4 = '조심할 행동은 읽고 답장이 늦을 때 추가 메시지를 연달아 보내는 것, 또는 SNS 반응을 과하게 해석하며 감정이 급격히 흔들리는 것입니다. 상대에게도 자신의 속도와 사정이 있습니다.';
        r5 = '1) 보내고 싶은 문장을 쓴 뒤 24시간 뒤에 다시 읽어 보며 감정적인 문장을 절반으로 줄여 보세요.\n2) 첫 연락 후 최소 3~7일은 추가 연락 없이 차분히 내 일상에 집중하세요.\n3) 답장이 와도 곧바로 과거 얘기를 꺼내기보다 현재의 편안한 안부로 대화의 신뢰부터 쌓아 보세요.';
      } else if (/연락이 올|연락.*올까|reach out|連絡は来|联系我|聯繫我|contacte|contato|recontacter|melden|ติดต่อกลับ|liên lạc lại|menghubungi/.test(qR)) {
        r1 = '헤어진 상대에게 언제 연락이 올지는 확정적으로 단정할 수 없습니다. 대신 일주 ' + p + '와 현재 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '시기적 기운') + '을 살펴보면, 서로의 감정이 가라앉고 일상 속에서 여유가 생길 때 자연스럽게 안부가 오갈 여지가 커지는 흐름입니다.';
        r2 = '원국(' + pillarLine + ')에서 ' + (domEl ? (domEl + ' 에너지가 강하고 ' + weakEl + ' 에너지가 보완 포인트인 만큼 ') : '타고난 구조상 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '기다리는 시간이 길어질수록 머릿속에서 좋은 기억만 미화하거나 반대로 불안만 커지기 쉽습니다. 기다림 자체가 내 삶의 중심이 되지 않도록 관리하는 것이 중요합니다.';
        r3 = '관계 회복의 흐름에서는 ‘조용한 간격’이 나쁜 신호만은 아닙니다. 다툼이나 피로감이 남은 직후보다 일정한 시간이 지나야 서로가 관계를 객관적으로 돌아볼 수 있기 때문입니다. ' + (wolunTxt ? ('현재 월운(' + wolunTxt + ')과 ') : '') + '앞으로 4~8주 동안은 연락 여부에 매달리기보다 내 리듬을 회복하는 시기로 삼아 보세요.';
        r4 = '조심할 패턴은 상대의 온라인 상태·프로필 사진 변화 하나하나에 의미를 부여하거나, 마음을 확인하려고 일부러 감정을 자극하는 게시물을 올리는 것입니다. 이런 행동은 오히려 거리감을 키울 수 있습니다.';
        r5 = '1) 연락을 기다리는 기한을 막연히 두지 말고 내 마음의 건강을 지킬 현실적 기준 기간을 정해 두세요.\n2) 이 시간을 활용해 수면·운동·일·취미처럼 내가 통제할 수 있는 영역을 먼저 정돈하세요.\n3) 혹시 연락이 오더라도 반가움에 서두르지 말고 담백하고 편안한 온도로 답해 보세요.';
      } else if (/행복한|이전보다|happier|以前より|更幸福|más feliz|mais feliz|plus heureux|glücklicher|ความสุขกว่า|hạnh phúc hơn|lebih bahagia/.test(qR)) {
        r1 = '다시 만났을 때 이전보다 행복한 관계를 만들 수 있을지는 재회 여부 자체가 아니라, 두 사람이 헤어진 원인을 실제로 바꿀 수 있느냐에 달려 있습니다. 일주 ' + p + '의 흐름에서는 같은 패턴을 인식하고 대화 방식을 한 단계만 조정해도 관계의 안정감이 크게 달라질 수 있는 구조입니다.';
        r2 = '원국(' + pillarLine + ')에서 ' + (domEl ? (domEl + ' 기운이 강하고 ' + weakEl + ' 기운을 보완해야 하는 구조이므로 ') : '성향상 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '이전에 반복됐던 갈등—연락 빈도, 감정 표현 방식, 서운함 누적—이 그대로 남아 있다면 다시 만나도 비슷한 지점에서 피로해지기 쉽습니다.';
        r3 = '이전보다 나아지는 재회의 핵심 신호는 ‘그리움’이 아니라 ‘변화에 대한 구체적 합의’입니다. ' + (relTxt ? ('현재 원국의 합·충 특징(' + relTxt + ')을 감안하면 ') : '') + '과거 잘못을 따지기보다 앞으로 힘든 순간에 어떻게 대화할지 서로의 기준을 부드럽게 맞출 수 있어야 합니다.';
        r4 = '조심할 점은 “다시는 안 그럴게”라는 막연한 다짐만 믿고 예전과 똑같은 속도로 돌아가는 것입니다. 감정이 올라온 상태의 약속은 오래 가기 어렵습니다.';
        r5 = '1) 이전 관계에서 가장 힘들었던 반복 갈등 1~2가지를 감정 빼고 사실만 적어 보세요.\n2) 내가 먼저 바꿀 수 있는 작은 행동 1가지와 상대와 조율하고 싶은 기준 1가지를 구분해 보세요.\n3) 다시 만날 기회가 오면 ‘예전으로 돌아가기’가 아니라 ‘새로운 규칙으로 시작하기’를 목표로 삼아 보세요.';
      } else if (/기다리는|새로운 인연|wait|new|待つべき|新的缘分|新的緣分|esperar|esperar|rencontrer|warten|รอคืนดี|chờ quay lại|menunggu/.test(qR)) {
        r1 = '재회를 기다릴지 새로운 인연으로 나아갈지는 미래의 정답이 미리 정해져 있는 문제가 아닙니다. 일주 ' + p + '와 현재 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '올해의 흐름') + ' 기준으로는, 어느 쪽을 택하더라도 ‘내 마음이 먼저 안정되고 나 자신을 잃지 않는 방향’이 훨씬 건강한 결과로 이어집니다.';
        r2 = '원국(' + pillarLine + ')에서 ' + (domEl ? ('강한 ' + domEl + ' 기운과 보완이 필요한 ' + weakEl + ' 기운을 보면 ') : '오행 구성을 살피면 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '한 번 정을 준 인연에 미련이 오래 남을 수 있지만, 그만큼 회복하고 난 뒤에는 더 성숙하고 편안한 관계를 선택할 힘도 분명히 가지고 있습니다.';
        r3 = '판단을 돕는 현실적 기준은 세 가지입니다. ① 두 사람이 헤어진 핵심 문제가 실제로 해결 가능한가, ② 내가 지금 기다리는 것이 ‘상대에 대한 존중과 애정’인가 ‘익숙함과 외로움’인가, ③ 이 기다림이 내 일상과 자존감을 깎아먹고 있지는 않은가. ' + (wolunTxt ? ('가까운 월운(' + wolunTxt + ')은 ') : '요즘 흐름은 ') + '감정 정리와 자기 회복을 병행하기에 좋은 때입니다.';
        r4 = '조심할 점은 억지로 마음을 끊으려 무리하게 새 사람을 만나거나, 반대로 아무것도 못 한 채 과거에만 멈춰 있는 것입니다. 두 극단 모두 내 마음을 지치게 합니다.';
        r5 = '1) 당장 ‘재회 vs 새 인연’을 양자택일로 끝내지 말고, 먼저 4주 동안은 나 자신을 회복하는 시간으로 정해 보세요.\n2) 상대와의 관계에서 좋았던 점뿐 아니라 현실적으로 힘들었던 점도 같은 비중으로 적어 균형 있게 바라보세요.\n3) 내 일상이 편안해질 때 자연스럽게 만남을 열어 두면, 재회든 새 인연이든 훨씬 좋은 선택을 할 수 있습니다.';
      } else {
        r1 = '헤어진 연인과 다시 만날 수 있을지는 상대의 속마음이나 재회 가능성을 확정적으로 단정할 수 없습니다. 다만 일주 ' + p + '와 현재 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '운의 흐름') + '을 기준으로 보면, 서두른 설득보다 서로의 감정이 정리되는 간격과 건강한 변화가 관계 회복의 가장 큰 열쇠입니다.';
        r2 = '원국(' + pillarLine + ')에서 ' + (domEl ? (domEl + ' 기운이 중심에 있고 ' + weakEl + ' 기운을 보완해야 하는 구조이므로 ') : '타고난 성향상 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '이별 직후에는 그리움과 불안이 커져 상대를 급히 붙잡고 싶어질 수 있지만, 한 박자 쉬어 가는 태도가 오히려 내 가치를 지켜 줍니다.';
        r3 = '재회 가능성을 현실적으로 높이는 것은 ‘운’보다 ‘준비된 태도’입니다. ' + (wolunTxt ? ('가까운 월운(' + wolunTxt + ')에서는 ') : '가까운 시기에는 ') + '무리한 만남 요구보다 편안한 일상 회복과 가벼운 안부 여지를 열어 두는 방향이 유리합니다.';
        r4 = '조심할 점은 과거 갈등을 해결하지 않은 채 감정만 앞세워 다시 시작하거나, 상대의 침묵을 내 가치 부족으로 받아들이며 스스로를 자책하는 것입니다.';
        r5 = '1) 이별의 핵심 원인을 상대 탓·내 탓으로 몰지 말고 반복된 대화 패턴으로 차분히 정리해 보세요.\n2) 연락 전에는 내 일상의 수면·운동·일 리듬을 먼저 회복해 안정된 상태를 만드세요.\n3) 다시 마주할 기회가 생기면 길고 무거운 해명보다 현재의 달라진 모습과 부드러운 존중을 보여 주세요.';
      }

      var rbox = function (head, body, accent) {
        return '<div class="ksd-ef-sec" style="border:1px solid ' + (accent ? 'rgba(192,132,252,.55)' : 'rgba(232,213,163,.22)') + ';' +
          'background:' + (accent ? 'rgba(192,132,252,.08)' : '#101423') + ';border-radius:12px;padding:14px;margin-top:12px;">' +
          '<div class="ksd-ef-sech" style="color:' + (accent ? '#E9D5FF' : '#E8D5A3') + ';font-weight:800;font-size:15px;margin-bottom:6px;">' + head + '</div>' +
          '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14px;line-height:1.72;white-space:pre-line;">' + body + '</div></div>';
      };

      var rbasis = '• 사주 원국: ' + pillarLine +
        (domEl ? ('\n• 강한 오행: ' + domEl + '  /  보완 오행: ' + weakEl) : '') +
        (yyTxt ? ('\n• 음양 균형: ' + yyTxt) : '') +
        (strengthTxt ? ('\n• 신강·신약: ' + strengthTxt) : '') +
        (yongTxt ? ('\n• 참고 용신: ' + yongTxt) : '') +
        (seunTxt ? ('\n• 현재 세운: ' + seunTxt + (wolunTxt ? ('  /  월운: ' + wolunTxt) : '')) : '');

      return rbox('🦊 천년 구미호 재회 맞춤 진단', '“' + concernText.trim().replace(/</g, '&lt;') + '”\n\n' + r1, true) +
        rbox('📜 실제 만세력 계산 근거', rbasis, false) +
        rbox('1. 이별 후 내 감정 흐름과 성향', r2, false) +
        rbox('2. 관계 회복 흐름과 거리 조절 조언', r3, false) +
        rbox('3. 꼭 조심해야 할 재회 실수 패턴', r4, false) +
        rbox('4. 현실적인 관계 회복 실천 전략 3가지', r5, false) +
        '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);color:rgba(232,213,163,.78);font-size:12px;line-height:1.5;">※ ' + rq.note + '</div>';
    }

    if (window.KSD_LAST_CAT === 'wealth') {
      var wq = WEALTH_Q_I18N[lang()] || WEALTH_Q_I18N.en;
      var qW = (concernText || '').toLowerCase();
      var nowD = new Date();
      var curY = nowD.getFullYear();
      var curM = nowD.getMonth() + 1;
      var birthY = parseInt(((res && res.input && res.input.year) || (document.getElementById('ef1-date') && (document.getElementById('ef1-date').value || '').slice(0,4)) || '1990'), 10);
      var ageNow = Math.max(15, curY - birthY);

      var wMain = '';
      if (/여유|언제|comfortable|余裕|宽裕|寬裕|cómodo|tranquilo|aise|entspannter|คล่องตัว|dư dả|lega/.test(qW)) {
        wMain = '경제적 여유가 열리는 시기는 ‘한 번의 대박’이 아니라 일주 ' + p + '의 수입 구조가 안정되고 고정 지출이 통제되는 순간에 찾아오기 쉽습니다. 현재 나이(만 ' + ageNow + '세 기준)와 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '올해 기운') + '을 고려하면, 먼저 현금 흐름의 누수를 막고 반복 수입을 단단히 다지는 과정이 체감 여유를 가장 빠르게 앞당깁니다.';
      } else if (/버는 방법|earn|稼ぎ方|赚钱|賺錢|ganar|ganhar|gagner|verdienen|หาเงิน|kiếm tiền|menghasilkan/.test(qW)) {
        wMain = '일주 ' + p + '와 ' + (domEl ? (domEl + ' 중심의 기운') : '원국 성향') + '으로 볼 때, 단기 투기성 수익보다 내 전문성·신뢰·지속적 고객 관계가 쌓이는 수익 모델이 훨씬 안정적이고 오래갑니다. 월급·본업 기반에 작은 반복 수익(콘텐츠·상담·중개·부업 등)을 얹는 이중 구조가 유리합니다.';
      } else if (/투자|재테크|invest|投資|投资|投資|invertir|investir|investieren|ลงทุน|đầu tư|investasi/.test(qW)) {
        wMain = '특정 종목이나 자산의 수익률을 확정적으로 단정할 수는 없습니다. 대신 ' + (domEl ? ('강한 ' + domEl + ' 기운과 보완이 필요한 ' + weakEl + ' 기운') : '사주의 균형') + '상, 한 번에 크게 베팅하거나 남의 말에 따라 추격 매수하는 패턴이 가장 위험합니다. 비상금·장기 분산·손실 한도 규칙을 먼저 세우세요.';
      } else if (/10년|앞으로 10|10 years|10年間|10年|10 ans|10 Jahren|10 ปี|10 năm|10 tahun/.test(qW)) {
        wMain = '앞으로 10년(' + curY + '~' + (curY + 9) + '년)의 재물 흐름은 ‘기반 정비(1~3년) → 수익 확장(4~6년) → 자산 방어·결실(7~10년)’의 리듬으로 관리할 때 가장 안정적입니다. 운이 강할 때 레버리지를 키우기보다 현금 비중과 우량 자산을 함께 챙기면 변동성을 크게 줄일 수 있습니다.';
      } else {
        wMain = curY + '년 올해(' + curM + '월 기준) 재물운은 일주 ' + p + '와 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '올해의 기운') + ' 흐름상 무리한 확장보다 ‘현금 흐름 관리·수입원 다각화·불필요 지출 차단’을 잘 지킬수록 체감 성과가 좋아지는 시기입니다. 특정 수익이나 성공을 단정할 수는 없지만, 원칙 있는 관리가 곧 운을 붙잡는 힘입니다.';
      }

      var wTrait = '원국(' + pillarLine + ')에서 ' + (domEl ? ('강한 기운은 ' + domEl + ', 보완이 필요한 기운은 ' + weakEl + '입니다. ') : '오행 균형을 보면 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '돈을 대할 때도 감정 기복이 적은 시기에는 판단이 매우 날카롭지만, 피곤하거나 조급할 때는 지름길의 유혹에 흔들리기 쉽습니다. 자신만의 ‘지출·투자 멈춤 규칙’을 문서로 정해 두면 타고난 재물 감각이 훨씬 안정적으로 살아납니다.';
      var wEarn  = '내 기운과 잘 맞는 돈 버는 방식은 크게 세 가지입니다.\n① 신뢰·설명·전문성을 바탕으로 한 대면/온라인 영업·자문·서비스\n② 한 번 만들어 두면 반복적으로 노출·유입되는 디지털 자산·콘텐츠·구독형 부수입\n③ 현금 흐름이 예측 가능한 본업 위에서 검증된 작은 프로젝트를 순차적으로 키우는 방식';
      var wSpend = '소비 성향은 평소 실용적으로 아끼다가도, 스트레스가 쌓이거나 기분을 전환하고 싶을 때 한 번에 크게 지출하기 쉬운 편입니다. 고정비(구독·보험·통신·할부)를 분기마다 한 번씩 점검하고, 10만 원 이상 비정기 지출은 ‘24시간 보류 규칙’을 적용해 보세요. 수입의 최소 15~25%는 입금 즉시 자동 분리 저축으로 묶어 두는 것이 가장 효과가 큽니다.';
      var wSave  = '재산 축적의 핵심은 ‘수익률’보다 ‘지속 가능한 저축·현금흐름 비율’입니다. 생활비 통장·비상금(3~6개월 생활비)·장기 투자 통장을 최소 3개로 분리하고, 예상치 못한 목돈이 들어올수록 먼저 부채와 비상금을 채운 뒤 여유 자금만 분산 운용하세요.';
      var wInv   = '투자·재테크에서 꼭 피해야 할 세 가지:\n1) 지인 추천이나 급등 소식에 휩쓸려 이해하지 못한 상품에 몰빵하는 것\n2) 생활비나 단기 필요 자금, 무리한 빚으로 고위험 자산에 들어가는 것\n3) 손실이 났을 때 복구하려는 조급함으로 더 큰 위험을 감수하는 것\n※ 특정 종목·코인·부동산의 수익이나 성공은 확정적으로 단정할 수 없으며, 최종 결정은 본인의 감내 가능 손실 범위 안에서 신중하게 판단하세요.';
      var wAge   = '• 20~30대: 소득의 크기보다 직무 전문성·신용·저축 습관을 다지는 시기입니다. 무리한 투자보다 종잣돈과 고정 현금흐름 확보가 우선입니다.\n• 40대: 수입과 지출이 동시에 커지는 구간입니다. 교육비·생활비·부채 비율을 명확히 통제하고 수입원을 두 갈래 이상으로 넓혀 두면 안정감이 높아집니다.\n• 50대 이후: 공격적인 증식보다 원금 보존·부채 축소·건강 비용 대비·꾸준한 현금흐름 설계가 재물운의 핵심입니다.';

      var yrLines = [];
      for (var yi = 0; yi < 10; yi++) {
        var yyNum = curY + yi;
        var phase = (yi < 3) ? '기반 정비·지출 점검·현금흐름 안정 구간' : (yi < 6) ? '수익 확장·전문성 결실·분산 투자 점검 구간' : '자산 방어·리스크 축소·장기 안정화 구간';
        yrLines.push('• ' + yyNum + '년 (만 ' + (ageNow + yi) + '세): ' + phase);
      }

      var moThemes = [
        '연간 예산 수립 및 고정 지출 다이어트',
        '불필요한 계약·구독 정리, 현금 흐름 점검',
        '본업 성과·영업·수입 기회 적극 탐색',
        '충동 지출 주의, 서류·세무·정산 꼼꼼 확인',
        '작은 부수입·프로젝트 테스트에 유리한 달',
        '상반기 결산, 비상금·저축 비율 재조정',
        '휴식·건강 관리 우선, 과도한 투자 결정 보류',
        '하반기 수익 계획 실행 및 고객·거래처 관리',
        '조건·계약서 재확인, 보수적 자금 운용 권장',
        '연말 정산·세금 대비 및 성과 수익 분리 저축',
        '지인 금전 거래·보증 주의, 분산 유지',
        '한 해 재무 총결산 및 내년 목표 설정'
      ];
      var moLines = moThemes.map(function (mt, idx) {
        return '• ' + (idx + 1) + '월' + ((idx + 1 === curM) ? ' [현재]' : '') + ': ' + mt;
      });

      var wbox = function (head, body, accent) {
        return '<div class="ksd-ef-sec" style="border:1px solid ' + (accent ? 'rgba(245,197,66,.55)' : 'rgba(232,213,163,.22)') + ';' +
          'background:' + (accent ? 'rgba(245,197,66,.08)' : '#101423') + ';border-radius:12px;padding:14px;margin-top:12px;">' +
          '<div class="ksd-ef-sech" style="color:' + (accent ? '#F5C542' : '#E8D5A3') + ';font-weight:800;font-size:15px;margin-bottom:6px;">' + head + '</div>' +
          '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14px;line-height:1.72;white-space:pre-line;">' + body + '</div></div>';
      };

      var wbasis = '• 사주 원국: ' + pillarLine +
        (domEl ? ('\n• 강한 오행: ' + domEl + '  /  보완 오행: ' + weakEl) : '') +
        (yyTxt ? ('\n• 음양 균형: ' + yyTxt) : '') +
        (strengthTxt ? ('\n• 신강·신약: ' + strengthTxt) : '') +
        (yongTxt ? ('\n• 참고 용신: ' + yongTxt) : '') +
        (seunTxt ? ('\n• 현재 세운: ' + seunTxt + (wolunTxt ? ('  /  월운: ' + wolunTxt) : '')) : '') +
        '\n• 기준 일자: ' + curY + '년 ' + curM + '월 (만 ' + ageNow + '세 기준)';

      return wbox('🐉 황금 용왕 재물 맞춤 진단', '“' + concernText.trim().replace(/</g, '&lt;') + '”\n\n' + wMain, true) +
        wbox('📜 실제 만세력 계산 근거', wbasis, false) +
        wbox('1. 타고난 재물 성향', wTrait, false) +
        wbox('2. 나에게 잘 맞는 돈 버는 방식', wEarn, false) +
        wbox('3. 소비 성향과 금전 관리 습관', wSpend, false) +
        wbox('4. 재산 축적 전략', wSave, false) +
        wbox('5. 투자·재테크 주의사항', wInv, false) +
        wbox('6. 연령대별 재물운 흐름', wAge, false) +
        wbox('7. 향후 10년(' + curY + '~' + (curY + 9) + '년) 재물 흐름', yrLines.join('\n'), false) +
        wbox('8. ' + curY + '년 월별(1~12월) 재물운 가이드', moLines.join('\n'), false) +
        '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);color:rgba(232,213,163,.78);font-size:12px;line-height:1.5;">※ ' + wq.note + '</div>';
    }

    if (window.KSD_LAST_CAT === 'career') {
      var cq = CAREER_Q_I18N[lang()] || CAREER_Q_I18N.en;
      var qC = (concernText || '').toLowerCase();
      var nowDC = new Date();
      var curYC = nowDC.getFullYear();
      var curMC = nowDC.getMonth() + 1;
      var birthYC = parseInt(((res && res.input && res.input.year) || (document.getElementById('ef1-date') && (document.getElementById('ef1-date').value || '').slice(0,4)) || '1990'), 10);
      var ageC = Math.max(15, curYC - birthYC);

      var cMain = '';
      if (/취업|job-hunt|就職|求职|求職|empleo|emploi|jobchancen|หางาน|xin việc|peluang kerja/.test(qC)) {
        cMain = '【취업 집중 진단】\n' + curYC + '년 취업 흐름은 일주 ' + p + '와 ' + (seunTxt ? ('세운(' + seunTxt + ')') : '올해의 기운') + '상 무작정 많이 지원하기보다, 내 강점이 분명하게 드러나는 핵심 직무 2~3개로 좁혀 지원하는 전략이 훨씬 유리합니다. 합격 시기를 확정적으로 단정할 수는 없지만, 이력서 수치 성과·포트폴리오·면접 답변을 준비한 상태로 상·하반기 채용 파도를 타면 기회 확률이 높아집니다.';
      } else if (/이직|계속|switching|stay|転職|跳槽|轉職|cambiarme|mudar|changer|wechseln|ย้ายงาน|chuyển việc|pindah/.test(qC)) {
        cMain = '【이직 vs 잔류 집중 진단】\n지금 직장을 계속 다닐지 이직할지는 감정적인 피로도만으로 결정하지 않는 것이 핵심입니다. 일주 ' + p + '의 구조에서는 ‘먼저 확실한 다음 선택지(오퍼)를 확보한 뒤 움직이는 안전 이직’이 훨씬 유리합니다. 현재 직장의 연봉·성장성·인간관계·체력을 표로 나눠 비교하고, 3~6개월 동안 이직 준비를 병행해 보세요.';
      } else if (/개인사업|창업|직장생활|business|emprend|selbstst|ธุรกิจ|kinh doanh|usaha/.test(qC)) {
        cMain = '【직장생활 vs 개인사업 집중 진단】\n' + (domEl ? (domEl + ' 중심의 기운과 보완 오행 ' + weakEl) : '원국 성향') + '으로 볼 때, 완전히 준비되지 않은 상태에서 고정 월급을 바로 끊기보다 ‘본업 안정 + 작은 개인 프로젝트 검증’으로 시작하는 하이브리드 방식이 가장 안전합니다. 첫 6개월~1년간 반복 매출과 고객 반응이 검증될 때 사업 비중을 키우는 것이 현명합니다.';
      } else if (/승진|성공|promotion|昇進|晋升|晉升|ascenso|promoção|beförder|เลื่อนตำแหน่ง|thăng tiến|promosi/.test(qC)) {
        cMain = '【승진·성공 집중 진단】\n승진 여부나 시기를 단정할 수는 없지만, 일주 ' + p + '가 조직에서 인정받는 핵심 경로는 ‘눈에 보이는 결과물 기록 + 상사·동료와의 신뢰 + 문제 해결력’입니다. 맡은 일을 묵묵히 해내는 것에 그치지 말고 분기마다 성과와 개선 수치를 짧고 명확하게 공유하는 습관이 평가를 크게 바꿉니다.';
      } else {
        cMain = '【직업 적성 집중 진단】\n일주 ' + p + '와 원국(' + pillarLine + ')을 기준으로 보면, 당신의 강점은 단순 반복보다 스스로 판단하고 고객·조직과 소통하며 결과를 만들어 내는 역할에서 크게 살아납니다. 아래 추천 직종과 업무 성향을 참고해 나만의 핵심 포지션을 좁혀 보세요.';
      }

      var cApt   = '원국에서 ' + (domEl ? ('가장 강한 기운은 ' + domEl + ', 보완이 필요한 기운은 ' + weakEl + '입니다. ') : '오행 흐름을 살피면 ') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '이 구조와 잘 맞는 대표 직종:\n• 대인·신뢰 기반: 영업·컨설팅·고객관리·HR·교육/코칭\n• 기획·실행 기반: 마케팅·콘텐츠·브랜드·PM·사업개발\n• 분석·정밀 기반: 데이터·재무·운영관리·IT/기술·품질관리';
      var cStyle = '• 장점: 책임감이 강하고 현실적인 목표를 세우면 끝까지 밀어붙이는 실행력이 뛰어납니다.\n• 단점: 완벽하게 하려다 혼자 일을 떠안거나, 피로가 누적되면 갑자기 의욕이 식기 쉽습니다. 업무 우선순위 3개만 남기고 나머지는 위임·일정 조율하는 습관이 장기 성과에 결정적입니다.';
      var cJob   = '취업운은 ‘기회의 크기’보다 ‘지원 직무 적합도와 준비 완성도’에 따라 체감 결과가 크게 달라집니다. ' + (wolunTxt ? ('현재 월운(' + wolunTxt + ')과 ') : '') + '가까운 2~3개월은 직무 키워드를 맞춘 이력서 버전 2개와 핵심 면접 사례 5개를 완성해 두고, 네트워킹·추천 채용도 적극 활용해 보세요.';
      var cMove  = '이직운은 불만을 피해 도망치듯 나갈 때보다 ‘더 나은 역할과 조건’을 선택해 이동할 때 빛납니다. 이직 체크리스트: ① 연봉/보상 상승폭, ② 2년 뒤 남는 직무 경력, ③ 상사·팀 문화. 3개 중 2개 이상 확실히 나아질 때 움직이세요.';
      var cPromo = '승진운은 실무 능력 50% + 가시성과 소통 50%입니다. 보고는 결론부터 한 줄로, 성과는 숫자와 전후 비교로 정리하고, 팀의 병목을 먼저 해결하는 태도가 평가권자의 신뢰를 끌어올립니다.';
      var cRel   = '직장 내 인간관계는 감정적으로 편을 나누기보다 일관된 약속·명확한 역할 공유·감정 절제가 핵심입니다. 의견이 부딪힐 때는 사람 대신 ‘기준과 일정’을 중심으로 대화하세요.';

      var c10 = [];
      for (var ci = 0; ci < 10; ci++) {
        var cy = curYC + ci;
        var cp = (ci < 3) ? '핵심 직무 역량 강화·성과 포트폴리오 축적 구간' : (ci < 6) ? '승진·이직·역할 확장 기회를 선별해 잡는 구간' : '리더십·전문가 포지션 안정화 및 장기 커리어 설계 구간';
        c10.push('• ' + cy + '년 (만 ' + (ageC + ci) + '세): ' + cp);
      }
      var cMos = [
        '연간 커리어 목표 및 핵심 KPI 설정',
        '이력서·포트폴리오·성과 기록 최신화',
        '지원·이직 탐색·외부 미팅 활발',
        '업무 프로세스 점검 및 계약·처우 확인',
        '협업·신규 프로젝트에서 존재감 발휘',
        '상반기 성과 중간 점검 및 피드백 반영',
        '체력 관리·번아웃 예방, 성급한 퇴사 보류',
        '하반기 핵심 과제 집중 및 전문성 강화',
        '평가·연봉 협상 자료 정리 및 네트워킹',
        '연간 성과 가시화, 승진·기회 대비',
        '직장 내 감정 충돌 주의, 문서 소통 강화',
        '한 해 커리어 회고 및 내년 전략 수립'
      ].map(function (mt, idx) {
        return '• ' + (idx + 1) + '월' + ((idx + 1 === curMC) ? ' [현재]' : '') + ': ' + mt;
      });

      var cbox = function (head, body, accent) {
        return '<div class="ksd-ef-sec" style="border:1px solid ' + (accent ? 'rgba(96,165,250,.55)' : 'rgba(232,213,163,.22)') + ';' +
          'background:' + (accent ? 'rgba(96,165,250,.08)' : '#101423') + ';border-radius:12px;padding:14px;margin-top:12px;">' +
          '<div class="ksd-ef-sech" style="color:' + (accent ? '#BFDBFE' : '#E8D5A3') + ';font-weight:800;font-size:15px;margin-bottom:6px;">' + head + '</div>' +
          '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14px;line-height:1.72;white-space:pre-line;">' + body + '</div></div>';
      };

      var cbasis = '• 사주 원국: ' + pillarLine +
        (domEl ? ('\n• 강한 오행: ' + domEl + '  /  보완 오행: ' + weakEl) : '') +
        (yyTxt ? ('\n• 음양 균형: ' + yyTxt) : '') +
        (strengthTxt ? ('\n• 신강·신약: ' + strengthTxt) : '') +
        (yongTxt ? ('\n• 참고 용신: ' + yongTxt) : '') +
        (seunTxt ? ('\n• 현재 세운: ' + seunTxt + (wolunTxt ? ('  /  월운: ' + wolunTxt) : '')) : '') +
        '\n• 기준 일자: ' + curYC + '년 ' + curMC + '월 (만 ' + ageC + '세 기준)';

      return cbox('🐯 백호 산신령 직업 맞춤 진단', '“' + concernText.trim().replace(/</g, '&lt;') + '”\n\n' + cMain, true) +
        cbox('📜 실제 만세력 계산 근거', cbasis, false) +
        cbox('1. 타고난 직업 적성 & 추천 직종', cApt, false) +
        cbox('2. 업무 성향과 직업적 장단점', cStyle, false) +
        cbox('3. 취업운 및 기회 준비', cJob, false) +
        cbox('4. 이직운과 이동 기준', cMove, false) +
        cbox('5. 승진운과 성과 인정 전략', cPromo, false) +
        cbox('6. 직장 내 인간관계 조언', cRel, false) +
        cbox('7. 향후 10년(' + curYC + '~' + (curYC + 9) + '년) 직업운 흐름', c10.join('\n'), false) +
        cbox('8. ' + curYC + '년 월별(1~12월) 직업운 가이드', cMos.join('\n'), false) +
        '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);color:rgba(232,213,163,.78);font-size:12px;line-height:1.5;">※ ' + cq.note + '</div>';
    }

    if (window.KSD_LAST_CAT === 'business') {
      var bq = BUSINESS_Q_I18N[lang()] || BUSINESS_Q_I18N.en;
      var qB = (concernText || '').toLowerCase();
      var nowDB = new Date();
      var curYB = nowDB.getFullYear();
      var curMB = nowDB.getMonth() + 1;
      var birthYB = parseInt(((res && res.input && res.input.year) || (document.getElementById('ef1-date') && (document.getElementById('ef1-date').value || '').slice(0,4)) || '1990'), 10);
      var ageB = Math.max(15, curYB - birthYB);

      var bMain = '';
      if (/업종|industry|業種|行业|行業|sector|ramo|branche|ประเภท|ngành|bidang/.test(qB)) {
        bMain = '【추천 업종 집중 진단】\n일주 ' + p + '와 ' + (domEl ? (domEl + ' 중심의 기운') : '원국 구성') + '은 재고와 고정비가 큰 전통 사업보다, 고객 신뢰·설명력·콘텐츠·중개·전문 서비스처럼 내 판단력과 실행 속도가 바로 매출로 연결되는 업종에 잘 맞습니다. 초기 고정비를 최소화한 소규모 테스트로 시장 반응을 먼저 확인해 보세요.';
      } else if (/창업|새로운 사업|launch|start|起業|创业|創業|emprender|abrir um negócio|lancer|gründung|เริ่มธุรกิจ|khởi nghiệp|memulai/.test(qB)) {
        bMain = '【올해 창업 타이밍 집중 진단】\n' + curYB + '년(' + (seunTxt ? ('세운 ' + seunTxt) : '올해 흐름') + ')은 무리한 대규모 투자로 출발하기보다 ‘최소 비용 실험(MVP) → 첫 유료 고객 10명 검증 → 단계적 확장’ 순서가 안전한 해입니다. 사업 성공이나 매출을 단정할 수는 없지만, 고정비 6개월치 현금을 확보한 상태에서 작게 시작하면 리스크가 크게 줄어듭니다.';
      } else if (/혼자|동업|solo|partnership|共同経営|合伙|合夥|socios|sociedade|association|partnerschaft|หุ้นส่วน|hợp tác|bermitra/.test(qB)) {
        bMain = '【단독 vs 동업 집중 진단】\n원국(' + pillarLine + ')과 ' + (domEl ? (domEl + ' 성향') : '기질') + '상 의사결정 속도와 책임 기준이 분명해 핵심 통제권을 본인이 쥐는 단독 운영이 갈등이 적습니다. 동업이 꼭 필요하다면 ① 지분·수익 분배 ② 역할·근무 시간 ③ 철수·정산 규칙을 시작 전에 서면 계약서로 명확히 정리하세요.';
      } else if (/유지|확장|전환|maintain|expand|pivot|維持|拡大|维持|扩张|轉型|mantener|expandir|manter|maintenir|halten|ausbauen|ประคอง|duy trì|pertahankan/.test(qB)) {
        bMain = '【유지 vs 확장 vs 전환 집중 진단】\n현재 사업을 결정할 때는 감이 아닌 3가지 숫자로 판단하세요: ① 최근 3~6개월 순이익 추세, ② 고객 재구매/소개율, ③ 투입 시간 대비 현금 흐름. 수익이 안정적이면 ‘기존 핵심 강화 + 작은 신규 실험’, 정체 상태라면 ‘고정비 절감 후 수익원 피벗’이 가장 현실적입니다.';
      } else {
        bMain = '【사업 적합성 집중 진단】\n일주 ' + p + '의 구조는 스스로 기준을 세우고 결과를 책임지는 역할에 강점이 있어 사업가적 잠재력이 있습니다. 다만 사업 성공과 매출은 운만으로 확정되지 않으며, 현금 흐름 관리·고객 신뢰·철저한 리스크 통제가 뒷받침될 때 비로소 장기 성과로 이어집니다.';
      }

      var bTrait = '원국(' + pillarLine + ')에서 ' + (domEl ? ('강한 기운은 ' + domEl + ', 보완이 필요한 기운은 ' + weakEl + '입니다. ') : '') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '경영 스타일은 직관과 추진력이 빠르면서도 현실 감각이 살아 있는 편입니다. 숫자 기록·계약 검증·정기 결산을 습관화하면 강점이 훨씬 크게 발휘됩니다.';
      var bInd   = '• 대인·신뢰형: 컨설팅·영업 대행·중개·교육/코칭·프리미엄 서비스\n• 디지털·확장형: 콘텐츠·온라인 커머스·앱/웹 서비스·구독형 플랫폼\n• 실무·전문형: 브랜드 기획·마케팅·운영 대행·특수 전문 분야';
      var bStart = '창업 전 반드시 체크할 3단계:\n1) 내 돈과 시간을 크게 쓰기 전에, 최소 10명의 실제 잠재 고객에게 유료 구매 의사를 확인하세요.\n2) 초기 고정비(임대료·인건비·재고)를 최대한 낮추고, 최소 6개월 버틸 현금 버퍼를 분리해 두세요.\n3) 본업을 완전히 끊기 전 부업·파일럿 형태로 먼저 수익성을 검증하세요.';
      var bCash  = '사업 자금 관리의 제1원칙은 ‘매출 ≠ 내 돈’입니다. 사업 계좌와 개인 생활비 계좌를 철저히 분리하고, 부가세·소득세·예비비 계좌를 따로 만들어 매출의 일정 비율을 즉시 떼어 두세요. 외상·미수금 기한 관리를 느슨하게 하면 이익이 나도 현금이 마릅니다.';
      var bPart  = '동업운에서는 ‘친해서’·‘믿어서’라는 구두 약속이 가장 큰 위험입니다. 공동 사업 시 지분율, 의사결정 최종 권한, 수익 정산 주기, 비용 한도, 결별 시 정산 방식 5가지를 반드시 계약서에 남기세요. 작은 용역·프로젝트 협업으로 3개월 먼저 합을 맞춰 보는 것이 가장 안전합니다.';
      var bCust  = '고객·거래처 관계는 과장된 약속보다 납기 준수·투명한 조건 안내·사후 관리가 장기 매출의 핵심입니다. 한 명의 대형 거래처에만 의존하기보다 안정적인 중·소 고객 비중을 넓히면 협상력과 안전성이 함께 올라갑니다.';
      var bRisk  = '확장과 위기관리 기준:\n• 확장 신호: 3개월 연속 흑자 + 반복 구매 발생 + 시스템/매뉴얼 준비 완료\n• 멈춤 신호: 적자를 메우기 위한 추가 차입, 무리한 고정비 증액, 핵심 인력·체력 붕괴\n※ 어떤 사업 아이템도 성공·매출·수익률을 확정적으로 보장할 수 없으며, 감내 가능한 손실 범위 안에서 단계적으로 실행하세요.';

      var b10 = [];
      for (var bi = 0; bi < 10; bi++) {
        var by = curYB + bi;
        var bp = (bi < 3) ? '모델 검증·고정비 통제·핵심 고객 확보 구간' : (bi < 6) ? '수익 안정·시스템화·선별적 확장 구간' : '브랜드 자산화·현금 비중 강화·리스크 방어 구간';
        b10.push('• ' + by + '년 (만 ' + (ageB + bi) + '세): ' + bp);
      }
      var bMos = [
        '연간 매출·비용 목표 및 손익분기점 재설정',
        '불필요한 구독·고정비 정리 및 계약 점검',
        '신규 고객 유입·홍보·제휴 활동 확대',
        '세무·부가세·정산 서류 및 미수금 집중 점검',
        '신규 상품·소규모 파일럿 테스트에 유리한 달',
        '상반기 손익 결산 및 주력 아이템 선택과 집중',
        '체력·운영 리듬 관리, 무리한 확장 보류',
        '하반기 캠페인 실행 및 핵심 거래처 관리',
        '동업·외주·임대 조건 재검토, 현금 버퍼 확보',
        '연말 성수기 대비 및 세금 예비 자금 분리',
        '외상 거래·보증 주의, 보수적 자금 집행',
        '연간 사업 총결산 및 내년 전략 수립'
      ].map(function (mt, idx) {
        return '• ' + (idx + 1) + '월' + ((idx + 1 === curMB) ? ' [현재]' : '') + ': ' + mt;
      });

      var bbox = function (head, body, accent) {
        return '<div class="ksd-ef-sec" style="border:1px solid ' + (accent ? 'rgba(245,197,66,.55)' : 'rgba(232,213,163,.22)') + ';' +
          'background:' + (accent ? 'rgba(245,197,66,.08)' : '#101423') + ';border-radius:12px;padding:14px;margin-top:12px;">' +
          '<div class="ksd-ef-sech" style="color:' + (accent ? '#F5C542' : '#E8D5A3') + ';font-weight:800;font-size:15px;margin-bottom:6px;">' + head + '</div>' +
          '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14px;line-height:1.72;white-space:pre-line;">' + body + '</div></div>';
      };

      var bbasis = '• 사주 원국: ' + pillarLine +
        (domEl ? ('\n• 강한 오행: ' + domEl + '  /  보완 오행: ' + weakEl) : '') +
        (yyTxt ? ('\n• 음양 균형: ' + yyTxt) : '') +
        (strengthTxt ? ('\n• 신강·신약: ' + strengthTxt) : '') +
        (yongTxt ? ('\n• 참고 용신: ' + yongTxt) : '') +
        (seunTxt ? ('\n• 현재 세운: ' + seunTxt + (wolunTxt ? ('  /  월운: ' + wolunTxt) : '')) : '') +
        '\n• 기준 일자: ' + curYB + '년 ' + curMB + '월 (만 ' + ageB + '세 기준)';

      return bbox('🐉 황금 용왕 사업 맞춤 진단', '“' + concernText.trim().replace(/</g, '&lt;') + '”\n\n' + bMain, true) +
        bbox('📜 실제 만세력 계산 근거', bbasis, false) +
        bbox('1. 타고난 사업 적성 & 경영 능력', bTrait, false) +
        bbox('2. 추천 사업 업종', bInd, false) +
        bbox('3. 창업 성향과 안전한 시작 기준', bStart, false) +
        bbox('4. 자금 관리 & 현금흐름 원칙', bCash, false) +
        bbox('5. 동업운 (단독 vs 동업 기준)', bPart, false) +
        bbox('6. 고객 및 거래처 관계 전략', bCust, false) +
        bbox('7. 사업 확장 & 위기관리 체크리스트', bRisk, false) +
        bbox('8. 향후 10년(' + curYB + '~' + (curYB + 9) + '년) 사업운 흐름', b10.join('\n'), false) +
        bbox('9. ' + curYB + '년 월별(1~12월) 사업운 가이드', bMos.join('\n'), false) +
        '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);color:rgba(232,213,163,.78);font-size:12px;line-height:1.5;">※ ' + bq.note + '</div>';
    }

    if (window.KSD_LAST_CAT === 'newyear') {
      var nq = NEWYEAR_Q_I18N[lang()] || NEWYEAR_Q_I18N.en;
      var qN = (concernText || '').toLowerCase();
      var domKey = (elems.length && elems[0].key) ? elems[0].key : 'earth';
      var weakKey = (elems.length && elems[elems.length - 1].key) ? elems[elems.length - 1].key : 'water';
      var fireTip = (domKey === 'fire' || domKey === 'earth')
        ? '2027년 정미년(丁未年 · 붉은 양의 해)은 천간 정화(丁火)와 지지 미토(未土)가 모두 따뜻하고 마른 기운이라, 당신의 원국과 겹쳐 추진력은 강하지만 과열·조급함·수분 부족을 조절하는 것이 핵심입니다.'
        : '2027년 정미년(丁未年 · 붉은 양의 해)은 천간 정화(丁火)와 지지 미토(未土)의 따뜻한 에너지가 들어와, 그동안 멈춰 있던 계획에 온기와 실행력을 보태 주기 좋은 해입니다.';

      var nMain = '';
      if (/재물|경제|wealth|financ|金運|财运|財運|dinheiro|argent|geld|การเงิน|tài lộc|rezeki/.test(qN)) {
        nMain = '【2027년 재물·경제 집중 진단】\n' + fireTip + ' 일주 ' + p + ' 기준으로 2027년은 한 번의 큰 수익을 노리기보다 현금흐름을 점검하고 반복 수입원을 다지는 쪽이 유리합니다. 특정 투자 수익을 단정할 수는 없지만, 고정비 관리와 분산 원칙을 지킬수록 체감 여유가 안정적으로 쌓입니다.';
      } else if (/연애|결혼|love|marriage|恋愛|結婚|恋爱|婚姻|amor|mariage|liebe|ความรัก|tình duyên|cinta/.test(qN)) {
        nMain = '【2027년 연애·결혼 집중 진단】\n' + fireTip + ' 일주 ' + p + '에게 2027년은 감정 표현이 따뜻하고 솔직해지기 쉬운 흐름입니다. 다만 말의 온도가 높아질 수 있으니, 갈등 상황에서는 속도를 늦추고 차분한 대화로 서로의 기준을 맞추는 태도가 좋은 인연과 결혼 논의에 도움이 됩니다.';
      } else if (/취업|이직|승진|사업|job|career|business|就職|転職|事業|求职|跳槽|事业|งาน|việc|kerja/.test(qN)) {
        nMain = '【2027년 직업·취업·승진·사업 집중 진단】\n' + fireTip + ' 일주 ' + p + '의 구조에서는 2027년 입춘(2월 4일경) 이후부터 움직임이 뚜렷해지기 쉽습니다. 무작정 크게 벌이기보다 핵심 직무·수익 모델 1~2개에 집중하고, 수치로 증명할 수 있는 기록을 쌓을 때 기회가 더 선명해집니다.';
      } else if (/좋은 달|주의해야|strongest|care|良い月|注意すべき|最好|注意|mejores|melhores|favorables|stärksten|เดือนไหน|tháng nào|bulan mana/.test(qN)) {
        nMain = '【2027년 핵심 월 타이밍 집중 진단】\n절기 기준으로 일주 ' + p + '에게 에너지가 정돈되기 쉬운 시기는 비교적 선선하고 균형 잡힌 가을~초겨울(신월·유월·해월: 양력 8~11월)이며, 열기와 일정이 몰리기 쉬운 초여름~한여름(오월·미월: 양력 6~7월)에는 무리한 확장·계약·감정 충돌을 한 박자 쉬어 가는 것이 유리합니다.';
      } else {
        nMain = '【2027년 정미년(丁未年) 전체 집중 진단】\n' + fireTip + ' 일주 ' + p + '의 흐름에서 2027년은 ‘속도보다 방향, 확장보다 내실’을 지키는 한 해로 설계할 때 가장 안정적이고 뜻깊은 변화를 만들 수 있습니다. 미래의 성공·질병·사고를 확정적으로 단정할 수는 없으며, 아래 12절기 월별 가이드를 참고해 한 달씩 리듬을 챙겨 보세요.';
      }

      var nyAll = '원국(' + pillarLine + ')에서 ' + (domEl ? ('강한 기운은 ' + domEl + ', 보완이 필요한 기운은 ' + weakEl + '입니다. ') : '') + (iljuInfo && iljuInfo.trait ? (iljuInfo.trait + ' ') : '') + '2027년 정미년(丁未年)은 겉으로 보기보다 내면의 열정과 현실 감각이 동시에 커지는 해입니다. 상반기에는 그동안 미뤄 둔 정리·준비·체력 관리를 끝내고, 하반기에는 검증된 목표를 중심으로 차근차근 결실을 거두는 흐름으로 계획해 보세요.';
      var nyMoney = '• 수입 흐름: 본업의 안정성을 기반으로 반복 가능한 수입 구조(전문성·고객관리·디지털 자산)를 보강하기 좋습니다.\n• 지출 관리: 따뜻한 화(火)·토(土) 해에는 체면·기분 전환·충동 소비가 커질 수 있어, 분기별 고정비 점검과 자동 분리 저축이 큰 방패가 됩니다.\n• 투자 유의: 급등 소식이나 지인 말에 흔들리지 말고 비상금(3~6개월 생활비)을 먼저 분리한 뒤 보수적으로 분산하세요.';
      var nyLove = '• 솔로/새 인연: 억지 만남보다 취미·배움·지인 소개처럼 대화가 편안한 자리에서 자연스럽게 호감이 싹트기 쉽습니다.\n• 연인/기혼: 서로의 바쁨과 피로를 배려하며 ‘짧고 따뜻한 대화’를 자주 나누면 작은 오해가 크게 번지지 않습니다.\n• 결혼 논의: 현실적 생활 습관·경제 관념·가족 거리감을 차분히 맞춘 뒤 서두르지 않고 결정하는 것이 유리합니다.';
      var nyCareer = '• 취업·이직: 입춘 이후(2~3월) 서류와 포트폴리오를 최신화하고, 4~5월·9~10월 채용 흐름에 맞춰 핵심 직무 2~3개로 좁혀 집중하세요.\n• 승진·인정: 묵묵히 일하는 것에 그치지 말고 분기마다 성과와 개선 수치를 짧고 명확한 기록으로 남기는 습관이 큰 힘이 됩니다.';
      var nyBiz = '• 신규·창업: 초기 고정비를 최소화하고 10명 이상의 실제 고객 검증을 거친 뒤 단계적으로 키우세요.\n• 기존 사업: 확장보다 재구매율·미수금 관리·수익성 낮은 라인 정리가 현금 흐름을 지켜 줍니다.';
      var nyRel = '2027년에는 감정적 온도가 올라가기 쉬워 가까운 사람(가족·오랜 친구·동료)일수록 말투를 한 단계 부드럽게 쓰는 것이 복을 지킵니다. 금전 거래·보증·과도한 부탁에는 친분과 별개로 명확한 선을 그어 두세요.';
      var nyHealth = '정미년의 따뜻하고 건조한 기운은 수면 부족·피로 누적·과음·스트레스로 컨디션이 흔들리기 쉬움을 시사합니다. 질병이나 사고를 단정하는 것이 아니라, ① 하루 7시간 안팎의 규칙적 수면 ② 충분한 수분 섭취 ③ 주 3회 가벼운 유산소·스트레칭 ④ 정기 건강검진으로 일상의 컨디션을 미리 챙기는 것이 최선입니다.';
      var nyChange = '새로운 기회와 변화는 대개 ‘불편하던 습관을 하나 바꿀 때’ 찾아옵니다. 2027년에는 낡은 인간관계·비효율적인 업무 방식·고정 지출 중 최소 한 가지씩을 정리하고, 그 빈자리에 나에게 맞는 배움·건강·새로운 시도를 채워 보세요.';

      // 2027 Jeongmi year exact solar-term monthly pillar guide (1~12월)
      var nyMonths = [
        { m:'1월', term:'소한·대한 (병오년 신축월 · 丙午年 辛丑月)', focus:'정리·마무리·연간 설계', tip:'새해 정미년 입춘(2월 4일) 직전의 준비 구간입니다. 지난 한 해 지출·일정·인간관계를 정리하고, 2027년 핵심 목표 3가지를 종이에 적어 보세요.', caution:'서둘러 큰 계약이나 새 투자를 시작하기보다 컨디션과 자료 점검에 집중하세요.' },
        { m:'2월', term:'입춘·우수 (정미년 임인월 · 丁未年 壬寅月)', focus:'새 출발·계획 실행', tip:'입춘부터 본격적인 2027년 정미년이 열립니다. 취업·이직·신규 프로젝트 준비를 실제 행동으로 옮기기 좋은 시기입니다.', caution:'시작 의욕이 앞서 여러 일을 동시에 벌이지 말고 우선순위 2개만 고르세요.' },
        { m:'3월', term:'경칩·춘분 (정미년 계묘월 · 丁未年 癸卯月)', focus:'인연·소통·확장', tip:'주변 제안과 만남이 늘어나기 쉽습니다. 업무 네트워킹·고객 접촉·편안한 모임에서 좋은 연결고리를 발견할 수 있습니다.', caution:'모든 약속을 다 수락하다 체력이 떨어지지 않게 주당 여백을 남겨 두세요.' },
        { m:'4월', term:'청명·곡우 (정미년 갑진월 · 丁未年 甲辰月)', focus:'기반 점검·계약 신중', tip:'진행 중인 일의 중간 결과를 숫자로 확인하기 알맞은 달입니다. 세무·서류·계약 조건을 꼼꼼히 살피면 불필요한 손실을 줄일 수 있습니다.', caution:'말로만 합의한 약속은 꼭 문자나 문서로 남겨 오해를 예방하세요.' },
        { m:'5월', term:'입하·소만 (정미년 을사월 · 丁未年 乙巳月)', focus:'추진력 상승·속도 조절', tip:'에너지가 빠르게 올라오며 홍보·영업·성과 만들기에서 추진력이 붙기 쉽습니다. 준비해 둔 아이디어를 작게 테스트해 보세요.', caution:'열기가 높아지는 시기이니 감정적 발언·과속·무리한 야근을 특히 조절하세요.' },
        { m:'6월', term:'망종·하지 (정미년 병오월 · 丁未年 丙午月)', focus:'과열 주의·체력 보호', tip:'정미년 중 화(火) 기운이 가장 강한 시기 중 하나입니다. 큰 도박이나 급한 방향 전환보다 기존 핵심 업무와 상반기 결산에 집중하세요.', caution:'충동 지출·대인 충돌·수면 부족에 주의하고 하루 20분 휴식 루틴을 지키세요.' },
        { m:'7월', term:'소서·대서 (정미년 정미월 · 丁未年 丁未月)', focus:'내실 다지기·보수적 운용', tip:'세운과 월운이 겹쳐 흐름이 뚜렷한 달입니다. 복잡한 일을 새로 추가하기보다 기존 자산·건강·관계를 단단히 지키는 전략이 가장 현명합니다.', caution:'성급한 이직·퇴사·무리한 투자 결정은 한 달만 미뤄 객관적으로 다시 보세요.' },
        { m:'8월', term:'입추·처서 (정미년 무신월 · 丁未年 戊申月)', focus:'전환·정돈·실익 챙기기', tip:'절기가 가을로 넘어가며 머리가 맑아지고 실리 판단력이 돌아옵니다. 상반기에 미뤄 둔 업무 개선과 하반기 수익 계획 세우기에 좋습니다.', caution:'피로가 남아 있을 수 있으니 무리한 일정 이동을 줄이고 수분·휴식을 챙기세요.' },
        { m:'9월', term:'백로·추분 (정미년 기유월 · 丁未年 己酉月)', focus:'결실·평가·정밀 검증', tip:'그동안 꾸준히 쌓아 온 신뢰와 실력이 평가받기 좋은 달입니다. 포트폴리오 공유·성과 보고·고객 후기 활용에 적극 나서 보세요.', caution:'작은 디테일 실수나 일정 착오가 생기지 않게 마감 전 한 번 더 점검하세요.' },
        { m:'10월', term:'한로·상강 (정미년 경술월 · 丁未年 庚戌月)', focus:'관계 조율·문서 정비', tip:'재무·계약·가족·동업 등 현실적인 기준을 정리하기 좋은 시기입니다. 연말 정산과 세금 예비 자금도 미리 분리해 두세요.', caution:'금전 부탁이나 보증은 정중히 거절하고, 원칙을 지켜 갈등을 줄이세요.' },
        { m:'11월', term:'입동·소설 (정미년 신해월 · 丁未年 辛亥月)', focus:'균형 회복·학습·회복', tip:'정미년의 열기를 식혀 주는 차분한 수(水) 기운이 들어와 마음의 여유와 직관이 깊어집니다. 공부·자격·차기 계획 구상에 매우 유리합니다.', caution:'추워지는 계절 변화에 맞춰 감기·수면·식습관 관리를 꾸준히 챙기세요.' },
        { m:'12월', term:'대설·동지 (정미년 임자월 · 丁未年 壬子月)', focus:'총결산·감사·다음 해 준비', tip:'2027년의 성과와 배움을 차분히 정리하고, 고마운 사람들에게 진심 어린 인사를 건네기 좋은 달입니다. 2028년 무신년을 위한 큰 그림을 그려 보세요.', caution:'연말 모임 지출·과음을 조절하고, 중요한 결정은 밝은 정신의 새해 초에 확정하세요.' }
      ];
      var nyMonthText = nyMonths.map(function (x) {
        return '■ ' + x.m + ' · ' + x.term + '\n• 핵심 흐름: ' + x.focus + '\n• 상세 운세: ' + x.tip + '\n• 주의·실천: ' + x.caution;
      }).join('\n\n');

      var nyLife = '2027년 정미년(丁未年)을 가장 빛나게 보내는 세 가지 원칙:\n1) ‘빠르게 많이’보다 ‘분명하게 꾸준히’: 잘 되는 일 2가지에 힘을 모으세요.\n2) ‘감정’이 올라올수록 ‘기록과 휴식’으로 식히세요: 큰 결정은 하룻밤 자고 다시 보세요.\n3) ‘운’을 기다리기보다 ‘내 생활 리듬’을 지키세요: 수면·현금 버퍼·신뢰할 수 있는 관계가 2027년 최고의 개운법입니다.';

      var nbox = function (head, body, accent) {
        return '<div class="ksd-ef-sec" style="border:1px solid ' + (accent ? 'rgba(251,146,60,.58)' : 'rgba(232,213,163,.22)') + ';' +
          'background:' + (accent ? 'rgba(251,146,60,.08)' : '#101423') + ';border-radius:12px;padding:14px;margin-top:12px;">' +
          '<div class="ksd-ef-sech" style="color:' + (accent ? '#FED7AA' : '#E8D5A3') + ';font-weight:800;font-size:15px;margin-bottom:6px;">' + head + '</div>' +
          '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14px;line-height:1.72;white-space:pre-line;">' + body + '</div></div>';
      };

      var nbasis = '• 사주 원국: ' + pillarLine +
        (domEl ? ('\n• 강한 오행: ' + domEl + '  /  보완 오행: ' + weakEl) : '') +
        (yyTxt ? ('\n• 음양 균형: ' + yyTxt) : '') +
        (strengthTxt ? ('\n• 신강·신약: ' + strengthTxt) : '') +
        (yongTxt ? ('\n• 참고 용신: ' + yongTxt) : '') +
        '\n• 2027년 세운: 정미년(丁未年 · 붉은 양의 해 · 입춘 2027-02-04 기준)' +
        '\n• 월운 기준: 명리학 12절기 기준(병오년 신축월 ~ 정미년 임자월)';

      return nbox('🔥 봉황 여왕 2027년 맞춤 진단', '“' + concernText.trim().replace(/</g, '&lt;') + '”\n\n' + nMain, true) +
        nbox('📜 실제 만세력 & 2027 정미년 절기 근거', nbasis, false) +
        nbox('1. 2027년 전체 운세', nyAll, false) +
        nbox('2. 재물운과 금전운', nyMoney, false) +
        nbox('3. 연애운과 결혼운', nyLove, false) +
        nbox('4. 직업운과 취업운', nyCareer, false) +
        nbox('5. 사업운과 창업운', nyBiz, false) +
        nbox('6. 인간관계와 가족운', nyRel, false) +
        nbox('7. 생활 및 건강관리 조언', nyHealth, false) +
        nbox('8. 새로운 기회와 변화', nyChange, false) +
        nbox('9. 2027년 1~12월 상세 월별 운세 (12절기 기준)', nyMonthText, false) +
        nbox('10. 2027년을 위한 종합 인생 조언', nyLife, false) +
        '<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);color:rgba(232,213,163,.78);font-size:12px;line-height:1.5;">※ ' + nq.note + '</div>';
    }

    var msg = '“' + concernText.trim().replace(/</g, '&lt;') + '”\n\n' +
      '타고난 일주(' + p + ')의 흐름을 바탕으로 볼 때, ' +
      '서두르기보다 지금 손에 쥔 선택지의 장단점을 숫자와 기한으로 정리한 뒤 한 단계씩 움직이는 전략이 유리합니다. ' +
      (domEl ? ('현재 사주에서 힘이 실리는 기운(' + domEl + ')을 활용하면 ') : '') +
      '중요한 결정과 대화에서 중심을 잡기 쉬워지며, 단기 감정보다 3~6개월 뒤의 지속 가능성을 기준으로 판단해 보세요.';
    var _cm3 = (CAT_READING_META[window.KSD_LAST_CAT] && (CAT_READING_META[window.KSD_LAST_CAT][lang()] || CAT_READING_META[window.KSD_LAST_CAT].en)) || null;
    if (_cm3 && _cm3.guide) msg += '\n\n' + _cm3.guide;
    return '<div class="ksd-ef-sec" style="border:1px solid rgba(245,197,66,.45);background:rgba(245,197,66,.06);border-radius:12px;padding:14px;margin-top:12px;">' +
      '<div class="ksd-ef-sech" style="color:#F5C542;font-weight:800;font-size:15px;margin-bottom:6px;">' + tx.concernHead + '</div>' +
      '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14.5px;line-height:1.65;white-space:pre-line;">' + msg + '</div></div>';
  }

  function runFullSajuReading(outEl, tx, concernText) {
    var ME = window.ManseryeokEngine;
    var DA = window.DeepAnalysisEngine;
    if (!ME || typeof ME.calculate !== 'function') {
      outEl.style.display = 'block';
      outEl.innerHTML = '<div style="color:#FCA5A5;font-size:14px;">만세력 엔진을 불러오는 중입니다. 잠시 후 다시 눌러 주세요.</div>';
      return;
    }
    var gWrap = document.querySelector('#ef1-name') && document.querySelector('#ef1-name').closest('.ksd-ef-card');
    var dVal = ((document.getElementById('ef1-date') && document.getElementById('ef1-date').value) || '1990-05-15').split('-');
    var tVal = ((document.getElementById('ef1-time') && document.getElementById('ef1-time').value) || '14:30').split(':');
    var unk = !!(document.getElementById('ef1-unk') && document.getElementById('ef1-unk').checked);
    var gender = (gWrap && gWrap.dataset.gender) || 'M';
    var name = (document.getElementById('ef1-name') && document.getElementById('ef1-name').value.trim()) || '';
    var payload = {
      name: name, gender: gender, calendarType: 'solar', isLeapMonth: false,
      year: dVal[0], month: dVal[1], day: dVal[2], hour: tVal[0], minute: tVal[1],
      unknownTime: unk, cityId: 'none', useSolarTime: false, jasiRule: 'midnight'
    };
    var res = ME.calculate(payload);
    if (!res || !res.ok) {
      outEl.style.display = 'block';
      outEl.innerHTML = '<div style="color:#FCA5A5;font-size:14px;">' + ((res && res.error) || '생년월일을 확인해 주세요.') + '</div>';
      return;
    }
    var secs = [];
    if (DA && typeof DA.generate === 'function') {
      try {
        var rpt = DA.generate('lifetime', res, null);
        if (rpt && Array.isArray(rpt.sections)) secs = rpt.sections;
      } catch (e) {}
    }
    var _lc = window.KSD_LAST_CAT || '';
    if ((!_lc || _lc === 'home' || _lc === 'lifetime' || _lc === 'free') && window.KSD_LIFETIME_ENGINE && typeof window.KSD_LIFETIME_ENGINE.generate === 'function') {
      var _ltOut = window.KSD_LIFETIME_ENGINE.generate(res, concernText, lang(), name);
      if (_ltOut && _ltOut.ok) {
        var _ltHtml = window.KSD_LIFETIME_ENGINE.renderHtml(_ltOut) +
          '';
        var _ltKey = [dVal.join('-'), gender, unk ? 'U' : tVal.join(':'), (concernText || '').trim().slice(0, 40)].join('|');
        try {
          var _ltList = JSON.parse(localStorage.getItem('ksd_saved_saju_v1') || '[]') || [];
          _ltList = _ltList.filter(function (x) { return x.key !== _ltKey; });
          _ltList.unshift({ key: _ltKey, title: (name ? name + ' · ' : '') + dVal.join('-') + ' 평생사주', html: _ltHtml, savedAt: Date.now() });
          // [archive save removed per user request]
          // [archive save removed per user request]
        } catch (e) {}
        outEl.style.display = 'block';
        outEl.innerHTML = _ltHtml;
        outEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    var _cm2 = (CAT_READING_META[window.KSD_LAST_CAT] && (CAT_READING_META[window.KSD_LAST_CAT][lang()] || CAT_READING_META[window.KSD_LAST_CAT].en)) || null;
    var html = '<div class="ksd-ef-out-h" style="color:#F5C542;font-size:18px;font-weight:800;margin-bottom:10px;">' +
      (name ? (name.replace(/</g, '&lt;') + ' · ') : '') + ((_cm2 && _cm2.title) || '종합사주 전체 풀이') + '</div>';
    html += buildConcernSection(concernText, res, tx);
    if (secs.length) {
      html += '<div style="margin:18px 0 8px;padding-top:14px;border-top:1px solid rgba(232,213,163,.22);color:#F5C542;font-weight:800;font-size:16px;">📘 상세 종합사주 리포트</div>';
    }
    secs.forEach(function (s) {
      var cleanH = String(s.h || '').replace(/\s*\((?:무료|유료[^)]*)\)/g, '').replace(/유료 정밀 리포트 구성/g, '전체 구성');
      var cleanT = String(s.t || '').replace(/유료 리포트에서/g, '아래 안내에서');
      html += '<div class="ksd-ef-sec" style="margin-top:10px;padding:12px 14px;border-radius:12px;background:#0F1322;border:1px solid rgba(232,213,163,.16);"><div class="ksd-ef-sech" style="color:#E8D5A3;font-weight:700;font-size:14.5px;margin-bottom:5px;">' + cleanH + '</div>' +
        '<div class="ksd-ef-sect" style="color:#E5E7EB;font-size:13.5px;line-height:1.68;">' + cleanT + '</div></div>';
    });
    html += '';

    // Save to vault so reopening NEVER asks for an ad again!
    var saveKey = [dVal.join('-'), gender, unk ? 'U' : tVal.join(':'), (concernText || '').trim().slice(0, 40)].join('|');
    try {
      var list = JSON.parse(localStorage.getItem('ksd_saved_saju_v1') || '[]') || [];
      list = list.filter(function (x) { return x.key !== saveKey; });
      list.unshift({ key: saveKey, title: (name ? name + ' · ' : '') + dVal.join('-') + ' 종합사주', html: html, savedAt: Date.now() });
          // [archive save removed per user request]
          // [archive save removed per user request]
    } catch (e) {}

    outEl.style.display = 'block';
    outEl.innerHTML = html;
    outEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function ensureFullSajuConcernAndAdBlock() {
    var vf = document.getElementById('view-fortune');
    if (!vf) return;
    var primaryBtn = vf.querySelector('.ksd-ef-cta');
    if (!primaryBtn || !primaryBtn.parentNode) return;
    var tx = SF_I18N[lang()] || SF_I18N.en;

    var wrap = document.getElementById('ksd-saju-concern-ad-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'ksd-saju-concern-ad-wrap';
      wrap.style.cssText = 'margin:20px 0 24px;padding:16px;border-radius:16px;background:#141724;border:1px solid rgba(232,213,163,.24);box-sizing:border-box;';
      wrap.innerHTML =
        '<label id="ksd-sc-lbl" for="ksd-sc-q" style="display:block;font-size:15px;font-weight:800;color:#F5C542;margin-bottom:8px;"></label>' +
        '<textarea id="ksd-sc-q" rows="3" style="display:block;width:100%;min-height:92px;box-sizing:border-box;border-radius:12px;border:1.5px solid rgba(245,197,66,.50);background:#070912;color:#F8FAFC;font-size:16px;line-height:1.45;padding:12px;resize:none;outline:none;"></textarea>' +
        '<div id="ksd-love-quick-qs" style="display:none;margin-top:12px;"></div>' +
        '<div id="ksd-sc-note" style="font-size:12.5px;color:#E8D5A3;text-align:center;line-height:1.45;margin:16px 0 10px;font-weight:600;"></div>' +
        '<button id="ksd-sc-btn" type="button" style="width:100%;min-height:52px;border-radius:14px;border:0;background:linear-gradient(135deg,#F5C542,#D4AF37);color:#070912;font-size:17px;font-weight:800;cursor:pointer;"></button>' +
        '<div id="ksd-sc-out" style="display:none;margin-top:18px;padding-top:14px;border-top:1px solid rgba(232,213,163,.20);"></div>';
      primaryBtn.parentNode.insertBefore(wrap, primaryBtn.nextSibling);

      var ta = wrap.querySelector('#ksd-sc-q');
      try { ta.value = localStorage.getItem('ksd_saju_concern') || ''; } catch (e) {}
      ta.addEventListener('input', function () {
        try { localStorage.setItem('ksd_saju_concern', ta.value); } catch (e) {}
      });
    }

    var done = getSajuAdCount();
    var _cm = (CAT_READING_META[window.KSD_LAST_CAT] && (CAT_READING_META[window.KSD_LAST_CAT][lang()] || CAT_READING_META[window.KSD_LAST_CAT].en)) || null;
    wrap.querySelector('#ksd-sc-lbl').textContent = (_cm && _cm.lbl) || tx.lbl;
    wrap.querySelector('#ksd-sc-q').placeholder = (_cm && _cm.ph) || tx.ph;
    var lqWrap = wrap.querySelector('#ksd-love-quick-qs');
    if (lqWrap) {
      var _Q_BY_CAT = { love: LOVE_Q_I18N, reunion: REUNION_Q_I18N, wealth: WEALTH_Q_I18N, career: CAREER_Q_I18N, business: BUSINESS_Q_I18N, newyear: NEWYEAR_Q_I18N };
      if (_Q_BY_CAT[window.KSD_LAST_CAT]) {
        var _qMap = _Q_BY_CAT[window.KSD_LAST_CAT];
        var lqData = _qMap[lang()] || _qMap.en;
        var curTa = wrap.querySelector('#ksd-sc-q');
        var curVal = (curTa && curTa.value || '').trim();
        var lqHtml = '<div style="font-size:12.5px;font-weight:700;color:#E8D5A3;margin:0 0 8px 2px;">' + lqData.head + '</div>';
        lqData.qs.forEach(function (qText) {
          var isSel = (curVal === qText);
          lqHtml += '<button type="button" class="ksd-love-q-btn" data-q="' + qText.replace(/"/g, '&quot;') + '" ' +
            'style="display:block;width:100%;text-align:left;padding:12px 14px;margin:0 0 8px;border-radius:12px;' +
            'border:1px solid ' + (isSel ? '#F5C542' : 'rgba(232,213,163,.26)') + ';' +
            'background:' + (isSel ? 'rgba(245,197,66,.16)' : '#0B0E1A') + ';' +
            'color:' + (isSel ? '#FFE69C' : '#F3E6C3') + ';font-size:14.5px;font-weight:600;line-height:1.38;cursor:pointer;box-sizing:border-box;">' +
            qText.replace(/</g, '&lt;') + '</button>';
        });
        lqHtml += '<div style="font-size:11.5px;color:rgba(232,213,163,.72);line-height:1.45;margin:4px 2px 0;">' + lqData.note + '</div>';
        lqWrap.innerHTML = lqHtml;
        lqWrap.style.display = 'block';
        Array.prototype.slice.call(lqWrap.querySelectorAll('.ksd-love-q-btn')).forEach(function (qb) {
          qb.onclick = function () {
            var q = qb.getAttribute('data-q') || '';
            var ta2 = wrap.querySelector('#ksd-sc-q');
            if (ta2) {
              ta2.value = q;
              try { localStorage.setItem('ksd_saju_concern', q); } catch (e) {}
              ta2.dispatchEvent(new Event('input', { bubbles: true }));
            }
            Array.prototype.slice.call(lqWrap.querySelectorAll('.ksd-love-q-btn')).forEach(function (other) {
              var sel = (other === qb);
              other.style.borderColor = sel ? '#F5C542' : 'rgba(232,213,163,.26)';
              other.style.background = sel ? 'rgba(245,197,66,.16)' : '#0B0E1A';
              other.style.color = sel ? '#FFE69C' : '#F3E6C3';
            });
          };
        });
      } else {
        lqWrap.style.display = 'none';
        lqWrap.innerHTML = '';
      }
    }
    wrap.querySelector('#ksd-sc-note').textContent = ((_cm && _cm.note) || tx.note);
    var btn = wrap.querySelector('#ksd-sc-btn');
    btn.textContent = (done >= 1) ? tx.openFree : tx.watch.replace('{d}', String(done));

    btn.onclick = function () {
      var curDone = getSajuAdCount();
      var concernText = (wrap.querySelector('#ksd-sc-q').value || '').trim();
      var outEl = wrap.querySelector('#ksd-sc-out');
      var reqMsgs = { en:'Please enter your question first.', ko:'고민 내용을 먼저 입력해 주세요.', ja:'お悩み内容を入力してください。', 'zh-CN':'请先输入您的问题。', 'zh-TW':'請先輸入您的問題。', es:'Escribe tu pregunta primero.', pt:'Escreva sua pergunta primeiro.', fr:'Veuillez saisir votre question.', de:'Bitte gib zuerst dein Anliegen ein.', th:'กรุณากรอกคำถามก่อน', vi:'Vui lòng nhập câu hỏi trước.', id:'Silakan tulis pertanyaanmu dulu.' };
      if (!concernText) {
        outEl.style.display = 'block';
        outEl.innerHTML = '<div style="color:#FCA5A5;font-size:14px;font-weight:700;text-align:center;">' + (reqMsgs[lang()] || reqMsgs.en) + '</div>';
        var taFocus = wrap.querySelector('#ksd-sc-q'); if (taFocus) taFocus.focus();
        return;
      }
      if (curDone >= 1) {
        runFullSajuReading(outEl, tx, concernText);
        return;
      }
      // Failure leaves curDone untouched; completion increments by +1 ONLY on verified reward signal!
      window.KSD_WATCH_REWARDED_AD(null, function () {
        var next = Math.min(1, curDone + 1);
        setSajuAdCount(next);
        ensureFullSajuConcernAndAdBlock();
        if (next >= 1) {
          runFullSajuReading(outEl, tx, concernText);
        }
      });
    };
  }


  // === FULL COMPATIBILITY CONCERN BOX + 2-AD GATE (0/1 -> 1/1 -> 1/1) + VAULT SAVE ===
  var __MEM_COMPAT_AD = 0; function getCompatAdCount() { return __MEM_COMPAT_AD; }
  function setCompatAdCount(n) { __MEM_COMPAT_AD = Math.max(0, Math.min(1, n)); }
  function readPersonPayload(prefix, defaultDate, defaultTime, defaultGender) {
    var elName = document.getElementById(prefix + '-name');
    var wrap = elName && elName.closest('.ksd-ef-card');
    var dVal = ((document.getElementById(prefix + '-date') && document.getElementById(prefix + '-date').value) || defaultDate).split('-');
    var tVal = ((document.getElementById(prefix + '-time') && document.getElementById(prefix + '-time').value) || defaultTime).split(':');
    return {
      name: (elName && elName.value.trim()) || '',
      gender: (wrap && wrap.dataset.gender) || defaultGender,
      calendarType: 'solar', isLeapMonth: false,
      year: dVal[0], month: dVal[1], day: dVal[2],
      hour: tVal[0], minute: tVal[1],
      unknownTime: !!(document.getElementById(prefix + '-unk') && document.getElementById(prefix + '-unk').checked),
      cityId: 'none', useSolarTime: false, jasiRule: 'midnight'
    };
  }
  function runFullCompatReading(outEl, tx, concernText) {
    var ME = window.ManseryeokEngine;
    var MT = window.MatchTarotEngine;
    if (!ME || typeof ME.calculate !== 'function') {
      outEl.style.display = 'block';
      outEl.innerHTML = '<div style="color:#FCA5A5;font-size:14px;">만세력 엔진을 불러오는 중입니다.</div>';
      return;
    }
    var pA = readPersonPayload('efA', '1992-05-15', '14:30', 'M');
    var pB = readPersonPayload('efB', '1994-09-20', '09:00', 'F');
    var sA = ME.calculate(pA), sB = ME.calculate(pB);
    if (sA.ok && sB.ok && lang() !== 'ko' && window.KSD_CAT_I18N && typeof window.KSD_CAT_I18N.renderCompat === 'function') {
      var _ceHtml = window.KSD_CAT_I18N.renderCompat(sA, sB, concernText, lang());
      if (_ceHtml) {
        var _cSaved = '';
        outEl.style.display = 'block';
        outEl.innerHTML = _ceHtml + _cSaved;
        try {
          var _ck = 'compat|' + [pA.year,pA.month,pA.day,pB.year,pB.month,pB.day,(concernText||'').slice(0,24)].join('-');
          var _cl = JSON.parse(localStorage.getItem('ksd_saved_saju_v1') || '[]') || [];
          _cl = _cl.filter(function (x) { return x.key !== _ck; });
          _cl.unshift({ key:_ck, title:'Red Thread Compatibility', html: _ceHtml + _cSaved, savedAt: Date.now() });
          // [archive save removed per user request]
        } catch (e) {}
        outEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (!sA.ok || !sB.ok) {
      outEl.style.display = 'block';
      outEl.innerHTML = '<div style="color:#FCA5A5;font-size:14px;">' + (!sA.ok ? sA.error : sB.error) + '</div>';
      return;
    }
    var m = (MT && MT.calculateMatch) ? MT.calculateMatch(sA, sB, 'couple') : null;
    var html = '<div class="ksd-ef-out-h" style="color:#F5C542;font-size:18px;font-weight:800;margin-bottom:10px;">' +
      '두 사람 궁합 전체 풀이' + (m && m.ok ? (' · ' + m.totalScore + '점') : '') + '</div>';
    if (concernText) {
      html += '<div class="ksd-ef-sec" style="border:1px solid rgba(245,197,66,.45);background:rgba(245,197,66,.06);border-radius:12px;padding:14px;margin-top:12px;">' +
        '<div class="ksd-ef-sech" style="color:#F5C542;font-weight:800;font-size:15px;margin-bottom:6px;">' + tx.concernHead + '</div>' +
        '<div class="ksd-ef-sect" style="color:#F3E6C3;font-size:14.5px;line-height:1.65;white-space:pre-line;">“' +
        concernText.replace(/</g, '&lt;') + '”\n\n두 사람의 타고난 오행과 일주 조합을 보면, 서로 다른 속도를 인정하고 ' +
        '중요한 대화는 감정이 가라앉은 타이밍에 짧고 명확하게 주고받을 때 신뢰가 단단해집니다.</div></div>';
    }
    if (m && Array.isArray(m.sections)) {
      m.sections.forEach(function (s) {
        html += '<div class="ksd-ef-sec" style="margin-top:12px;"><div class="ksd-ef-sech" style="color:#E8D5A3;font-weight:700;font-size:15px;margin-bottom:4px;">' + s.h + '</div>' +
          '<div class="ksd-ef-sect" style="color:#E5E7EB;font-size:14px;line-height:1.65;">' + s.t + '</div></div>';
      });
    }
    html += '';
    try {
      var list = JSON.parse(localStorage.getItem('ksd_saved_saju_v1') || '[]') || [];
      list.unshift({ key: 'compat|' + Date.now(), title: (pA.name || '나') + ' ♥ ' + (pB.name || '상대') + ' 궁합', html: html, savedAt: Date.now() });
          // [archive save removed per user request]
    } catch (e) {}
    outEl.style.display = 'block';
    outEl.innerHTML = html;
    outEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  var COMPAT_Q_I18N = {
    ko: {
      head: '추천 질문',
      note: '상대방의 속마음이나 결혼·이별 여부를 확정적으로 단정하지 않고, 두 사람의 만세력 흐름으로 참고 방향을 살펴봅니다.',
      qs: [
        '우리 두 사람은 서로 잘 맞는 궁합인가요?',
        '지금 만나는 사람과 결혼하면 행복할까요?',
        '우리 사이에 자주 갈등이 생기는 이유는 무엇인가요?',
        '우리 두 사람의 재물 궁합은 어떤가요?',
        '우리는 오래 함께할 수 있는 인연인가요?'
      ]
    },
    en: {
      head: 'Suggested Questions',
      note: 'Without claiming certainty about feelings, marriage, or breakups, this offers guidance based on both Saju charts.',
      qs: [
        'Are the two of us a good match for each other?',
        'Would marrying the person I am seeing now make us happy?',
        'Why do conflicts keep coming up between us?',
        'How is our financial compatibility as a couple?',
        'Are we meant to stay together long-term?'
      ]
    },
    ja: {
      head: 'おすすめの質問',
      note: 'お相手の本心や結婚・別れを断定せず、二人の四柱推命の流れから現実的なヒントを見ます。',
      qs: [
        '私たち二人の相性は合っていますか？',
        '今の恋人と結婚したら幸せになれますか？',
        '二人の間にすれ違いが多い理由は何ですか？',
        '私たち二人の金運の相性はどうですか？',
        '私たちは長く一緒にいられるご縁ですか？'
      ]
    },
    'zh-CN': {
      head: '推荐提问',
      note: '不武断判定对方内心或婚姻分合，仅结合双方八字走势提供参考方向。',
      qs: [
        '我们两个人互相合得来吗？',
        '和现在交往的人结婚会幸福吗？',
        '我们之间经常发生矛盾的原因是什么？',
        '我们两个人的财运合拍吗？',
        '我们是能长久走下去的缘分吗？'
      ]
    },
    'zh-TW': {
      head: '推薦提問',
      note: '不武斷判定對方內心或婚姻分合，僅結合雙方八字走勢提供參考方向。',
      qs: [
        '我們兩個人互相合得來嗎？',
        '和現在交往的人結婚會幸福嗎？',
        '我們之間經常發生矛盾的原因是什麼？',
        '我們兩個人的財運合拍嗎？',
        '我們是能長久走下去的緣分嗎？'
      ]
    },
    es: {
      head: 'Preguntas sugeridas',
      note: 'Sin afirmar sentimientos, matrimonio o ruptura, ofrece orientación realista con ambas cartas Saju.',
      qs: [
        '¿Somos una buena pareja el uno para el otro?',
        '¿Seríamos felices si nos casamos con mi pareja actual?',
        '¿Por qué surgen conflictos con frecuencia entre nosotros?',
        '¿Cómo es nuestra compatibilidad financiera?',
        '¿Podemos permanecer juntos a largo plazo?'
      ]
    },
    pt: {
      head: 'Perguntas sugeridas',
      note: 'Sem garantir sentimentos, casamento ou término, traz orientação realista com os dois mapas Saju.',
      qs: [
        'Nós dois combinamos bem um com o outro?',
        'Seríamos felizes casando com quem estou agora?',
        'Por que surgem conflitos frequentes entre nós?',
        'Como é nossa compatibilidade financeira?',
        'Somos um vínculo para ficar juntos por muito tempo?'
      ]
    },
    fr: {
      head: 'Questions suggérées',
      note: 'Sans affirmer les pensées, le mariage ou la rupture, cette lecture guide selon les deux thèmes Saju.',
      qs: [
        'Sommes-nous vraiment compatibles tous les deux ?',
        'Serions-nous heureux en nous mariant avec mon partenaire actuel ?',
        'Pourquoi y a-t-il souvent des conflits entre nous ?',
        'Quelle est notre compatibilité financière ?',
        'Sommes-nous faits pour rester ensemble longtemps ?'
      ]
    },
    de: {
      head: 'Vorgeschlagene Fragen',
      note: 'Ohne Gefühle, Heirat oder Trennung sicher festzulegen, bietet die Analyse Orientierung nach beiden Saju-Bildern.',
      qs: [
        'Passen wir zwei gut zusammen?',
        'Wären wir glücklich, wenn wir jetzt heiraten?',
        'Warum entstehen zwischen uns so oft Konflikte?',
        'Wie steht es um unsere finanzielle Kompatibilität?',
        'Können wir langfristig zusammenbleiben?'
      ]
    },
    th: {
      head: 'คำถามแนะนำ',
      note: 'ไม่ฟันธงใจอีกฝ่าย การแต่งงาน หรือการเลิกรา แต่ให้แนวทางจากดวงสี่เสาของทั้งคู่',
      qs: [
        'เราสองคนเข้ากันได้ดีไหม?',
        'ถ้าแต่งงานกับคนที่คบอยู่ตอนนี้จะมีความสุขไหม?',
        'ทำไมเราสองคนถึงทะเลาะกันบ่อย?',
        'ดวงการเงินของเราสองคนเข้ากันแค่ไหน?',
        'เราจะเป็นคู่ที่อยู่ด้วยกันได้นานไหม?'
      ]
    },
    vi: {
      head: 'Câu hỏi gợi ý',
      note: 'Không khẳng định chắc chắn suy nghĩ, hôn nhân hay chia tay, chỉ gợi ý thực tế theo hai lá số Tứ Trụ.',
      qs: [
        'Hai chúng tôi có hợp nhau không?',
        'Kết hôn với người hiện tại có hạnh phúc không?',
        'Vì sao giữa chúng tôi hay xảy ra mâu thuẫn?',
        'Độ hợp về tài chính của hai người thế nào?',
        'Chúng tôi có thể gắn bó lâu dài không?'
      ]
    },
    id: {
      head: 'Pertanyaan Rekomendasi',
      note: 'Tidak memastikan isi hati, pernikahan, atau perpisahan, hanya memberi panduan dari kedua bagan Saju.',
      qs: [
        'Apakah kita berdua cocok satu sama lain?',
        'Apakah akan bahagia jika menikah dengan pasangan sekarang?',
        'Mengapa konflik sering muncul di antara kita?',
        'Bagaimana kecocokan finansial kita berdua?',
        'Bisakah kita bersama untuk jangka panjang?'
      ]
    }
  };

  function ensureCompatConcernAndAdBlock() {
    var vc = document.getElementById('view-compat');
    if (!vc) return;
    var primaryBtn = vc.querySelector('.ksd-ef-cta');
    if (!primaryBtn || !primaryBtn.parentNode) return;
    var tx = SF_I18N[lang()] || SF_I18N.en;
    var wrap = document.getElementById('ksd-compat-concern-ad-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'ksd-compat-concern-ad-wrap';
      wrap.style.cssText = 'margin:20px 0 24px;padding:16px;border-radius:16px;background:#141724;border:1px solid rgba(232,213,163,.24);box-sizing:border-box;';
      wrap.innerHTML =
        '<label id="ksd-cc-lbl" for="ksd-cc-q" style="display:block;font-size:15px;font-weight:800;color:#F5C542;margin-bottom:8px;"></label>' +
        '<textarea id="ksd-cc-q" rows="3" style="display:block;width:100%;min-height:92px;box-sizing:border-box;border-radius:12px;border:1.5px solid rgba(245,197,66,.50);background:#070912;color:#F8FAFC;font-size:16px;line-height:1.45;padding:12px;resize:none;outline:none;"></textarea>' +
        '<div id="ksd-compat-quick-qs" style="margin-top:12px;"></div>' +
        '<div id="ksd-cc-note" style="font-size:12.5px;color:#E8D5A3;text-align:center;line-height:1.45;margin:16px 0 10px;font-weight:600;word-break:keep-all;"></div>' +
        '<button id="ksd-cc-btn" type="button" style="width:100%;min-height:52px;border-radius:14px;border:0;background:linear-gradient(135deg,#F5C542,#D4AF37);color:#070912;font-size:17px;font-weight:800;cursor:pointer;"></button>' +
        '<div id="ksd-cc-out" style="display:none;margin-top:18px;padding-top:14px;border-top:1px solid rgba(232,213,163,.20);"></div>';
      primaryBtn.parentNode.insertBefore(wrap, primaryBtn.nextSibling);
      var ta = wrap.querySelector('#ksd-cc-q');
      try { ta.value = localStorage.getItem('ksd_compat_concern') || ''; } catch (e) {}
      ta.addEventListener('input', function () {
        try { localStorage.setItem('ksd_compat_concern', ta.value); } catch (e) {}
      });
    }
    var done = getCompatAdCount();
    wrap.querySelector('#ksd-cc-lbl').textContent = tx.lbl;
    wrap.querySelector('#ksd-cc-q').placeholder = tx.ph;
    var cqWrap = wrap.querySelector('#ksd-compat-quick-qs');
    if (cqWrap) {
      var cqData = COMPAT_Q_I18N[lang()] || COMPAT_Q_I18N.en;
      var curCcTa = wrap.querySelector('#ksd-cc-q');
      var curCcVal = (curCcTa && curCcTa.value || '').trim();
      var cqHtml = '<div style="font-size:12.5px;font-weight:700;color:#E8D5A3;margin:0 0 8px 2px;">' + cqData.head + '</div>';
      cqData.qs.forEach(function (qText) {
        var isSel = (curCcVal === qText);
        cqHtml += '<button type="button" class="ksd-compat-q-btn" data-q="' + qText.replace(/"/g, '&quot;') + '" ' +
          'style="display:block;width:100%;text-align:left;padding:12px 14px;margin:0 0 8px;border-radius:12px;' +
          'border:1px solid ' + (isSel ? '#F5C542' : 'rgba(232,213,163,.26)') + ';' +
          'background:' + (isSel ? 'rgba(245,197,66,.16)' : '#0B0E1A') + ';' +
          'color:' + (isSel ? '#FFE69C' : '#F3E6C3') + ';font-size:14.5px;font-weight:600;line-height:1.38;cursor:pointer;box-sizing:border-box;">' +
          qText.replace(/</g, '&lt;') + '</button>';
      });
      cqHtml += '<div style="font-size:11.5px;color:rgba(232,213,163,.72);line-height:1.45;margin:4px 2px 0;">' + cqData.note + '</div>';
      cqWrap.innerHTML = cqHtml;
      Array.prototype.slice.call(cqWrap.querySelectorAll('.ksd-compat-q-btn')).forEach(function (qb) {
        qb.onclick = function () {
          var q = qb.getAttribute('data-q') || '';
          var ta2 = wrap.querySelector('#ksd-cc-q');
          if (ta2) {
            ta2.value = q;
            try { localStorage.setItem('ksd_compat_concern', q); } catch (e) {}
            ta2.dispatchEvent(new Event('input', { bubbles: true }));
          }
          Array.prototype.slice.call(cqWrap.querySelectorAll('.ksd-compat-q-btn')).forEach(function (other) {
            var sel = (other === qb);
            other.style.borderColor = sel ? '#F5C542' : 'rgba(232,213,163,.26)';
            other.style.background = sel ? 'rgba(245,197,66,.16)' : '#0B0E1A';
            other.style.color = sel ? '#FFE69C' : '#F3E6C3';
          });
        };
      });
    }
    wrap.querySelector('#ksd-cc-note').textContent = tx.note;
    var btn = wrap.querySelector('#ksd-cc-btn');
    btn.textContent = (done >= 1) ? tx.openFree : tx.watch.replace('{d}', String(done));
    btn.onclick = function () {
      var concernText = (wrap.querySelector('#ksd-cc-q').value || '').trim();
      var outEl = wrap.querySelector('#ksd-cc-out');
      var reqMsgs = { en:'Please enter your question first.', ko:'고민 내용을 먼저 입력해 주세요.', ja:'お悩み内容を入力してください。', 'zh-CN':'请先输入您的问题。', 'zh-TW':'請先輸入您的問題。', es:'Escribe tu pregunta primero.', pt:'Escreva sua pergunta primeiro.', fr:'Veuillez saisir votre question.', de:'Bitte gib zuerst dein Anliegen ein.', th:'กรุณากรอกคำถามก่อน', vi:'Vui lòng nhập câu hỏi trước.', id:'Silakan tulis pertanyaanmu dulu.' };
      if (!concernText) {
        outEl.style.display = 'block';
        outEl.innerHTML = '<div style="color:#FCA5A5;font-size:14px;font-weight:700;text-align:center;">' + (reqMsgs[lang()] || reqMsgs.en) + '</div>';
        var taF = wrap.querySelector('#ksd-cc-q'); if (taF) taF.focus();
        return;
      }
      var curDone = getCompatAdCount();
      if (curDone >= 1) { runFullCompatReading(outEl, tx, concernText); return; }
      window.KSD_WATCH_REWARDED_AD(null, function () {
        var next = Math.min(1, curDone + 1);
        setCompatAdCount(next);
        ensureCompatConcernAndAdBlock();
        if (next >= 1) { runFullCompatReading(outEl, tx, concernText); setCompatAdCount(0); ensureCompatConcernAndAdBlock(); }
      });
    };
  }

  window.KSD_MOUNT_SAJU_AD = function () { ensureFullSajuConcernAndAdBlock(); ensureCompatConcernAndAdBlock(); };
  var _lastSyncCat = '__init__';
  var _lastSyncLang = '__init__';
  setInterval(function () {
    var curCat = window.KSD_LAST_CAT || '';
    var curLg = lang();
    var needSaju = document.querySelector('#view-fortune .ksd-ef-cta') && (
      !document.getElementById('ksd-saju-concern-ad-wrap') ||
      curCat !== _lastSyncCat ||
      curLg !== _lastSyncLang
    );
    if (needSaju) {
      var _catChanged = (_lastSyncCat !== '__init__' && curCat !== _lastSyncCat);
      _lastSyncCat = curCat;
      _lastSyncLang = curLg;
      if (_catChanged) {
        setAdCount(0);
        var _oldTa = document.getElementById('ksd-sf-q'); if (_oldTa) _oldTa.value = '';
        var _oldOut = document.getElementById('ksd-sf-out'); if (_oldOut) { _oldOut.style.display = 'none'; _oldOut.innerHTML = ''; }
      }
      ensureFullSajuConcernAndAdBlock();
    }
    if (document.querySelector('#view-compat .ksd-ef-cta') && (!document.getElementById('ksd-compat-concern-ad-wrap') || window.__KSD_COMPAT_LANG !== curLg)) { window.__KSD_COMPAT_LANG = curLg; ensureCompatConcernAndAdBlock(); }
  }, 300);


  // === 100% 12-LANGUAGE TAROT SCREEN TRANSLATOR ===
  var T12 = {
    en:      { qLbl:'What is on your mind?', qPh:'Feel free to enter your question or concern.', title:'Dark Moon 78 Tarot', sub:'78 original tarot cards reflecting your mind', s3:'3 Cards', s5:'5 Cards', s7:'7 Cards', s10:'10 Cards', draw:'Shuffle & Draw ({n})', flipAll:'Flip All', foot:'* Tap each card for a 3D flip. All tarot spreads unlock free after 1 short ad.', up:'Upright', rev:'Reversed' },
    ko:      { qLbl:'무엇이 궁금하신가요?', qPh:'궁금한 점이나 고민을 자유롭게 입력하세요.', title:'흑월 78장 고유 타로', sub:'당신의 마음을 비추는 78장 오리지널 타로 카드', s3:'3장', s5:'5장', s7:'7장', s10:'10장', draw:'카드 섞고 뽑기 ({n}장)', flipAll:'전체 뒤집기', foot:'※ 각 카드를 터치하면 3D 뒤집기 애니메이션이 작동합니다. 모든 타로는 광고 1회 시청 후 무료로 열립니다.', up:'정', rev:'역' },
    ja:      { qLbl:'今、気になることは？', qPh:'ご質問やお悩みを自由に入力してください。', title:'黒月 78枚オリジナルタロット', sub:'あなたの心を映す78枚のタロットカード', s3:'3枚', s5:'5枚', s7:'7枚', s10:'10枚', draw:'シャッフルして引く ({n}枚)', flipAll:'すべてめくる', foot:'※ 各カードをタップすると3D反転します。すべてのタロットは広告1回視聴後に無料で開きます。', up:'正', rev:'逆' },
    'zh-CN': { qLbl:'你想问什么？', qPh:'请自由输入你的问题或烦恼。', title:'黑月 78张原创塔罗', sub:'映照内心的78张原创塔罗牌', s3:'3张', s5:'5张', s7:'7张', s10:'10张', draw:'洗牌并抽牌 ({n}张)', flipAll:'全部翻开', foot:'※ 点击每张牌可3D翻转。所有塔罗观看1次广告后免费解锁。', up:'正位', rev:'逆位' },
    'zh-TW': { qLbl:'你想問什麼？', qPh:'請自由輸入你的問題或煩惱。', title:'黑月 78張原創塔羅', sub:'映照內心的78張原創塔羅牌', s3:'3張', s5:'5張', s7:'7張', s10:'10張', draw:'洗牌並抽牌 ({n}張)', flipAll:'全部翻開', foot:'※ 點擊每張牌可3D翻轉。所有塔羅觀看1次廣告後免費解鎖。', up:'正位', rev:'逆位' },
    es:      { qLbl:'¿Qué tienes en mente?', qPh:'Escribe libremente tu pregunta o inquietud.', title:'Tarot Luna Oscura 78', sub:'78 cartas originales que reflejan tu mente', s3:'3 Cartas', s5:'5 Cartas', s7:'7 Cartes', s10:'10 Cartas', draw:'Mezclar y sacar ({n})', flipAll:'Voltear todo', foot:'* Toca cada carta para voltearla en 3D. Todas las tiradas se abren gratis tras 1 anuncio.', up:'Derecha', rev:'Invertida' },
    pt:      { qLbl:'O que está em sua mente?', qPh:'Escreva livremente sua pergunta ou dúvida.', title:'Tarô Lua Negra 78', sub:'78 cartas originais que refletem sua mente', s3:'3 Grátis', s5:'5 Cartas', s7:'7 Cartes', s10:'10 Cartas', draw:'Embaralhar e tirar ({n})', flipAll:'Virar todas', foot:'* Toque em cada carta para virar em 3D. 5+ cartas abrem grátis após anúncios curtos.', up:'Normal', rev:'Invertida' },
    fr:      { qLbl:'Quelle est votre question ?', qPh:'Écrivez librement votre question ou préoccupation.', title:'Tarot Lune Noire 78', sub:'78 cartes originales reflétant votre esprit', s3:'3 Gratuit', s5:'5 Cartes', s7:'7 Cartes', s10:'10 Cartes', draw:'Mélanger et tirer ({n})', flipAll:'Tout retourner', foot:'* Touchez chaque carte pour un retournement 3D. 5+ cartes gratuites après de courtes pubs.', up:'Droite', rev:'Inversée' },
    de:      { qLbl:'Was beschäftigt dich?', qPh:'Gib hier frei deine Frage oder Sorge ein.', title:'Dunkelmond 78 Tarot', sub:'78 originale Tarotkarten für deinen Geist', s3:'3 Cartas', s5:'5 Karten', s7:'7 Karten', s10:'10 Karten', draw:'Mischen & ziehen ({n})', flipAll:'Alle wenden', foot:'* Tippe auf jede Karte für 3D-Wenden. Ab 5 Karten gratis nach kurzen Werbeclips.', up:'Aufrecht', rev:'Umgekehrt' },
    th:      { qLbl:'คุณอยากรู้อะไร?', qPh:'พิมพ์คำถามหรือเรื่องที่กังวลได้อย่างอิสระ', title:'ไพ่ทาโรต์จันทร์ทมิฬ 78 ใบ', sub:'ไพ่ทาโรต์ต้นฉบับ 78 ใบที่สะท้อนใจคุณ', s3:'3 ใบ ฟรี', s5:'5 ใบ', s7:'7 ใบ', s10:'10 ใบ', draw:'สับและจับไพ่ ({n} ใบ)', flipAll:'เปิดทั้งหมด', foot:'* แตะไพ่แต่ละใบเพื่อพลิกแบบ 3D การเปิด 5 ใบขึ้นไปดูโฆษณาสั้นเพื่อปลดล็อกฟรี', up:'ตั้งตรง', rev:'กลับหัว' },
    vi:      { qLbl:'Bạn đang băn khoăn điều gì?', qPh:'Hãy thoải mái nhập câu hỏi hoặc tâm sự của bạn.', title:'Tarot Trăng Đen 78 lá', sub:'78 lá bài tarot gốc phản chiếu tâm trí bạn', s3:'3 lá Miễn phí', s5:'5 lá', s7:'7 lá', s10:'10 lá', draw:'Xào & rút bài ({n} lá)', flipAll:'Lật tất cả', foot:'* Chạm từng lá để lật 3D. Từ 5 lá trở lên mở miễn phí sau quảng cáo ngắn.', up:'Xuôi', rev:'Ngược' },
    id:      { qLbl:'Apa yang ingin kamu tanyakan?', qPh:'Silakan tulis pertanyaan atau kegelisahanmu.', title:'Tarot Bulan Gelap 78', sub:'78 kartu tarot orisinal yang mencerminkan pikiranmu', s3:'3 Cartas', s5:'5 Kartu', s7:'7 Kartu', s10:'10 Kartu', draw:'Acak & tarik ({n})', flipAll:'Balik semua', foot:'* Ketuk setiap kartu untuk animasi 3D. 5+ kartu terbuka gratis setelah iklan singkat.', up:'Tegak', rev:'Terbalik' }
  };

  var _lastT12Lang = '';
  function translateTarotScreen() {
    var curL = lang();
    var tx = T12[curL] || T12.en;
    var vt = document.getElementById('view-tarot');
    if (!vt) return;

    // 1. Remove stray duplicate question box inside #ksd-t78-panel if top textarea exists
    var topTas = vt.querySelectorAll('textarea');
    var dupWrap = document.getElementById('ksd-t78-q-wrap');
    if (dupWrap && topTas.length > 1) dupWrap.remove();

    // 2. Tag & translate top question label & placeholder (works across ANY A -> B -> C language switch!)
    vt.querySelectorAll('div, label, h2, h3').forEach(function (el) {
      if (el.children.length > 0) return;
      var k = el.getAttribute('data-t12-key');
      var s = (el.textContent || '').trim();
      if (!k && /무엇이 궁금하신가요|What is on your mind|今、気になる|你想问|你想問|¿Qué tienes|O que está|Quelle est|Was beschäftigt|คุณอยากรู้อะไร|Bạn đang băn khoăn|Apa yang ingin/.test(s)) {
        k = 'qLbl';
        el.setAttribute('data-t12-key', k);
      }
      if (k === 'qLbl') el.textContent = tx.qLbl;
    });
    vt.querySelectorAll('textarea').forEach(function (ta) {
      ta.placeholder = tx.qPh;
    });

    // 3. Tag & translate #ksd-t78-panel elements permanently
    var tp = document.getElementById('ksd-t78-panel');
    if (!tp) return;
    tp.querySelectorAll('h3, h4, div, p, span').forEach(function (el) {
      if (el.children.length > 0) return;
      var k = el.getAttribute('data-t12-key');
      var s = (el.textContent || '').trim();
      if (!k) {
        if (s === '흑월 78장 고유 타로') k = 'title';
        else if (s === '당신의 마음을 비추는 78장 오리지널 타로 카드') k = 'sub';
        else if (s.indexOf('3D 뒤집기 애니메이션이 작동합니다') !== -1) k = 'foot';
        if (k) el.setAttribute('data-t12-key', k);
      }
      if (k && tx[k]) el.textContent = tx[k];
      if (!k) {
        if (/\(정\)$/.test(s)) { el.setAttribute('data-t12-dir', 'up'); el.setAttribute('data-t12-base', s.replace(/\(정\)$/, '')); }
        else if (/\(역\)$/.test(s)) { el.setAttribute('data-t12-dir', 'rev'); el.setAttribute('data-t12-base', s.replace(/\(역\)$/, '')); }
      }
      var dir = el.getAttribute('data-t12-dir');
      var base = el.getAttribute('data-t12-base');
      if (dir && base !== null) {
        el.textContent = base + '(' + (dir === 'up' ? tx.up : tx.rev) + ')';
      }
    });

    // 4. Spread buttons (data-tn is permanent!)
    tp.querySelectorAll('.t78-spread-btn').forEach(function (b) {
      var n = b.getAttribute('data-tn');
      if (n === '3') b.textContent = tx.s3;
      else if (n === '5') b.textContent = tx.s5;
      else if (n === '7') b.textContent = tx.s7;
      else if (n === '10') b.textContent = tx.s10;
    });

    // 5. Draw & Flip All buttons
    var cnt = getSelectedTarotCount();
    var db = document.getElementById('t78-draw-btn');
    if (db) db.textContent = tx.draw.replace('{n}', String(cnt));
    tp.querySelectorAll('button').forEach(function (b) {
      var s = (b.textContent || '').trim();
      if (b.id === 't78-flip-btn' || b.id === 't78-flip-all-btn' || b.getAttribute('data-t12-key') === 'flipAll' || s === '전체 뒤집기') {
        b.setAttribute('data-t12-key', 'flipAll');
        b.textContent = tx.flipAll;
      }
    });
    _lastT12Lang = curL;
  }

  // Continuously keep Tarot screen synced whenever language changes or card panel re-renders
  setInterval(function () {
    var vt = document.getElementById('view-tarot');
    if (!vt) return;
    if (lang() !== _lastT12Lang || (document.getElementById('ksd-t78-panel') && /흑월 78장|카드 섞고 뽑기|전체 뒤집기/.test(document.getElementById('ksd-t78-panel').textContent) && lang() !== 'ko')) {
      translateTarotScreen();
      syncTarotMultiAdUI();
    }
  }, 300);

  function applyFreeAdLabels() {
    var u = t();

    // 1. Replace AI Chat bottom tab label with Tarot (홈 / 운세 / 타로 / 궁합 / 보관함)
    syncUnifiedAdCtas();
    syncTarotMultiAdUI();
    var oldHub = document.getElementById('ksd-all-cats-hub'); if (oldHub) oldHub.remove();
    var chatSpan = document.getElementById('dk-chat');
    if (chatSpan) chatSpan.textContent = u.tarot;

    // 2. Replace ALL price displays in #ksd9-prod-list with '광고 보고 무료 이용' / '보관함 · 광고 없음'
    document.querySelectorAll('#ksd9-prod-list .ksd9-prod').forEach(function (card) {
      var id = card.getAttribute('data-rpt-card') || '';
      var pr = card.querySelector('.ksd9-prod-price');
      if (pr) {
        var unlocked = id && window.KSD_IS_UNLOCKED('rpt:' + id);
        pr.textContent = unlocked ? u.unlocked : u.watchAd;
        pr.style.fontSize = '11.5px';
      }
    });

    // 3. Ensure ONE subtle Banner Ad placeholder sits at bottom of Daily Fortune panel (#ksd9-panel)
    var dp = document.getElementById('ksd9-panel');
    if (dp) {
      var bs = document.getElementById('ksd-banner-slot');
      if (!bs) {
        bs = document.createElement('div');
        bs.id = 'ksd-banner-slot';
        dp.appendChild(bs);
      }
      bs.textContent = u.banner + ' · ' + window.KSD_ADMOB_TEST_IDS.iosBanner;
    }

    // 4. Scrub any visible ₩ / 원 price tags on modal preview buttons inside #ksd9-modal
    document.querySelectorAll('#ksd9-modal button').forEach(function (b) {
      if (/[₩원]/.test(b.textContent || '')) {
        b.textContent = u.watchAd;
      }
    });
  }

  // Intercept bottom AI Chat tab -> open dedicated Tarot screen directly!
  document.addEventListener('click', function (ev) {
    var tb = ev.target && ev.target.closest('button[data-tab="chat"]');
    if (tb) {
      ev.preventDefault();
      ev.stopPropagation();
      if (typeof window.openDedicatedTarot === 'function') {
        window.openDedicatedTarot();
      }
      return;
    }
    // Intercept #ksd9-prod-list card click -> verify rewarded ad (unless already unlocked in vault!)
    var pCard = ev.target && ev.target.closest('#ksd9-prod-list .ksd9-prod');
    if (pCard && !ev.__ksdAdDone) {
      var rptId = pCard.getAttribute('data-rpt-card') || '';
      if (rptId && !window.KSD_IS_UNLOCKED('rpt:' + rptId)) {
        ev.preventDefault();
        ev.stopPropagation();
        window.KSD_WATCH_REWARDED_AD('rpt:' + rptId, function () {
          var btn = pCard.querySelector('button[data-rpt]');
          if (btn) btn.click();
        });
      }
    }
  }, true);

  // Sync on load & language switch
  function boot() {
    applyFreeAdLabels();
    setTimeout(applyFreeAdLabels, 350);
    setTimeout(applyFreeAdLabels, 900);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  document.addEventListener('click', function (ev) {
    if (ev.target && ev.target.closest('[data-lang], #sheet-lang button')) {
      setTimeout(applyFreeAdLabels, 120);
      setTimeout(applyFreeAdLabels, 400);
    }
  });

  // === CLEAN SETTINGS TAB (rename 보관함->설정, hide unused dev/soon blocks, add Privacy/Terms/Ad Notice) ===
  var SETTINGS_TAB_LBL = {
    en:'Settings', ko:'설정', ja:'設定', 'zh-CN':'设置', 'zh-TW':'設定',
    es:'Ajustes', pt:'Ajustes', fr:'Réglages', de:'Einstell.', th:'ตั้งค่า', vi:'Cài đặt', id:'Setelan'
  };
  var LEGAL_CARD_I18N = {
    ko: { h:'개인정보 · 이용약관 · 광고 안내', p:'• 입력한 생년월일·출생시간·고민은 사주/타로 계산을 위해서만 기기 내에서 처리되며 외부 AI 서버로 전송하지 않습니다.\n• 본 서비스는 무료 제공을 위해 보상형 광고 및 배너 광고를 포함합니다(출시 시 Apple ATT / Google UMP 준수).\n• 전통 명리·타로 해석은 참고용이며 미래의 성공·질병·사고를 단정하지 않습니다.' },
    en: { h:'Privacy · Terms · Ad Notice', p:'• Birth date, time, and questions are processed locally on your device for Saju/Tarot calculation only and never sent to external AI servers.\n• This free app includes banner and rewarded ads (with Apple ATT / Google UMP consent upon App Store release).\n• Readings are for reflection only and do not guarantee future events, health, or outcomes.' },
    ja: { h:'プライバシー・規約・広告案内', p:'• 入力情報は四柱推命・タロット計算のみ端末内で処理され、外部AIへ送信しません。\n• 無料提供のためバナー・リワード広告を含みます（公開時はATT/UMP準拠）。\n• 鑑定は参考情報であり未来を断定しません。' },
    'zh-CN': { h:'隐私 · 条款 · 广告说明', p:'• 输入信息仅在本地用于命理与塔罗计算，不发送至外部AI服务器。\n• 免费服务包含横幅与激励广告（上架时遵循ATT/UMP）。\n• 解读仅供参考，不保证未来结果。' },
    'zh-TW': { h:'隱私 · 條款 · 廣告說明', p:'• 輸入資訊僅在本地用於命理與塔羅計算，不發送至外部AI伺服器。\n• 免費服務包含橫幅與激勵廣告（上架時遵循ATT/UMP）。\n• 解讀僅供參考，不保證未來結果。' },
    es: { h:'Privacidad · Términos · Anuncios', p:'• Tus datos se procesan solo en el dispositivo y no se envían a IA externa.\n• App gratuita con anuncios (ATT/UMP al publicar).\n• Uso solo orientativo.' },
    pt: { h:'Privacidade · Termos · Anúncios', p:'• Seus dados são processados apenas no aparelho, sem IA externa.\n• App grátis com anúncios (ATT/UMP).\n• Conteúdo apenas orientativo.' },
    fr: { h:'Confidentialité · Conditions · Pubs', p:'• Vos données restent locales sur l’appareil, sans IA externe.\n• Application gratuite financée par la publicité (ATT/UMP).\n• Lecture indicative uniquement.' },
    de: { h:'Datenschutz · AGB · Werbung', p:'• Eingaben bleiben lokal auf dem Gerät ohne externe KI.\n• Kostenlose App mit Werbung (ATT/UMP beim Release).\n• Nur zur Orientierung.' },
    th: { h:'ความเป็นส่วนตัว · ข้อตกลง · โฆษณา', p:'• ข้อมูลประมวลผลในเครื่องเท่านั้น ไม่ส่งไป AI ภายนอก\n• แอปฟรีมีโฆษณา (ATT/UMP เมื่อเปิดตัว)\n• ใช้เพื่ออ้างอิงเท่านั้น' },
    vi: { h:'Riêng tư · Điều khoản · Quảng cáo', p:'• Dữ liệu chỉ xử lý trên thiết bị, không gửi AI ngoài.\n• Ứng dụng miễn phí có quảng cáo (ATT/UMP).\n• Chỉ mang tính tham khảo.' },
    id: { h:'Privasi · Ketentuan · Iklan', p:'• Data diproses lokal di perangkat tanpa AI eksternal.\n• Aplikasi gratis berisi iklan (ATT/UMP).\n• Hanya untuk referensi.' }
  };

  function polishSettingsTab() {
    var l = lang();
    var tabLbl = SETTINGS_TAB_LBL[l] || SETTINGS_TAB_LBL.en;
    document.querySelectorAll('.dock .dock-btn[data-tab="vault"], #dk-vault, .dock .dock-btn[data-tab="lib"], .dock .dock-btn[data-tab="library"], #dk-lib').forEach(function (btn) {
      var sp = btn.querySelector('span:last-child') || btn.querySelector('.lbl');
      if (sp) sp.textContent = tabLbl;
    });

    // Hide empty "Saved Library" heading + empty message (keep Reset Saved Device Data button!)
    var vh = document.getElementById('vault-heading');
    if (vh) {
      vh.style.display = 'none';
      var sib = vh.nextElementSibling;
      while (sib && sib.tagName !== 'BUTTON') {
        if (/아직 저장된 사주가|No saved readings|保存された|暂无保存|尚無儲存/i.test(sib.textContent || '')) {
          sib.style.display = 'none';
        }
        sib = sib.nextElementSibling;
      }
    }

    // Hide unused AI Voice SOON, BGM & SFX SOON rows, and Brand Emblem Lockups dev card
    document.querySelectorAll('.set-row').forEach(function (row) {
      var txt = row.textContent || '';
      if (/AI Voice|BGM & SFX/.test(txt)) row.style.display = 'none';
    });
    document.querySelectorAll('h2').forEach(function (h2) {
      if ((h2.textContent || '').trim() === 'Brand Emblem Lockups' && h2.parentElement) {
        h2.parentElement.style.display = 'none';
      }
    });

    // Add App-Store-ready Privacy / Terms / Ad Notice card right under Animation & Audio Settings
    var anchorCard = document.querySelector('.set-row') && document.querySelector('.set-row').closest('.card, .panel, section, div[style*="border"]');
    if (anchorCard && anchorCard.parentElement) {
      var legalId = 'ksd-legal-settings-card';
      var lc = document.getElementById(legalId);
      var ld = LEGAL_CARD_I18N[l] || LEGAL_CARD_I18N.en;
      if (!lc) {
        lc = document.createElement('div');
        lc.id = legalId;
        lc.style.cssText = 'margin-top:14px;padding:16px;border-radius:16px;border:1px solid rgba(232,213,163,.22);background:#0F1322;';
        anchorCard.parentElement.insertBefore(lc, anchorCard.nextSibling);
      }
      lc.innerHTML = '<div style="font-size:15px;font-weight:800;color:#F5C542;margin-bottom:8px;">' + ld.h + '</div>' +
        '<div style="font-size:13px;line-height:1.68;color:#E5E7EB;white-space:pre-line;">' + ld.p + '</div>';
    }
  }
  setInterval(polishSettingsTab, 450);
  setTimeout(polishSettingsTab, 100);

})();


  // === VIRAL SHARE WITH FRIENDS (12 languages, native iOS/Android share sheet + clipboard fallback) ===
  var SHARE_URL = 'https://pangpang-studio-kr.github.io/k-saju-destiny/';
  var SHARE_I18N = {
    ko: { btn:'친구에게 공유하기', title:'K-SAJU DESTINY (K사주 데스티니)', text:'무료 사주·궁합·재회·타로 78장을 12개 언어로 볼 수 있는 앱이에요! 같이 해봐요.', copied:'공유 링크를 복사했어요! 카톡이나 문자로 붙여넣기 하세요.' },
    en: { btn:'Share with Friends', title:'K-SAJU DESTINY', text:'Check out K-SAJU DESTINY — free Korean Saju, compatibility, and 78-card Tarot in 12 languages!', copied:'Link copied! Paste it to share with friends.' },
    ja: { btn:'友達にシェア', title:'K-SAJU DESTINY', text:'無料の四柱推命・相性・78枚タロットを12言語で楽しめます！', copied:'リンクをコピーしました！' },
    'zh-CN': { btn:'分享给朋友', title:'K-SAJU DESTINY', text:'支持12种语言的免费八字、合婚与78张塔罗牌应用！', copied:'已复制分享链接！' },
    'zh-TW': { btn:'分享給朋友', title:'K-SAJU DESTINY', text:'支援12種語言的免費八字、合婚與78張塔羅牌應用！', copied:'已複製分享連結！' },
    es: { btn:'Compartir con amigos', title:'K-SAJU DESTINY', text:'Saju coreano gratis, compatibilidad y 78 cartas de Tarot en 12 idiomas.', copied:'¡Enlace copiado!' },
    pt: { btn:'Compartilhar com amigos', title:'K-SAJU DESTINY', text:'Saju coreano grátis, compatibilidade e 78 cartas de Tarô em 12 idiomas.', copied:'Link copiado!' },
    fr: { btn:'Partager avec des amis', title:'K-SAJU DESTINY', text:'Saju coréen gratuit, compatibilité et Tarot 78 cartes en 12 langues.', copied:'Lien copié !' },
    de: { btn:'Mit Freunden teilen', title:'K-SAJU DESTINY', text:'Kostenloses koreanisches Saju, Kompatibilität & 78-Karten-Tarot in 12 Sprachen.', copied:'Link kopiert!' },
    th: { btn:'แชร์ให้เพื่อน', title:'K-SAJU DESTINY', text:'ดูดวงซาจูเกาหลี ความรัก และไพ่ทาโรต์ 78 ใบฟรี 12 ภาษา!', copied:'คัดลอกลิงก์แล้ว!' },
    vi: { btn:'Chia sẻ với bạn bè', title:'K-SAJU DESTINY', text:'Xem Tứ Trụ Hàn Quốc, hợp đôi & 78 lá Tarot miễn phí bằng 12 ngôn ngữ!', copied:'Đã sao chép liên kết!' },
    id: { btn:'Bagikan ke Teman', title:'K-SAJU DESTINY', text:'Saju Korea gratis, kecocokan, & Tarot 78 kartu dalam 12 bahasa!', copied:'Tautan disalin!' }
  };

  window.KSD_SHARE_MODAL = function () {
    var sd = SHARE_I18N[lang()] || SHARE_I18N.en;
    var old = document.getElementById('ksd-share-modal');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'ksd-share-modal';
    ov.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;';
    var card = document.createElement('div');
    card.style.cssText = 'width:100%;max-width:380px;background:#0F1322;border:1.5px solid #F5C542;border-radius:18px;padding:20px;box-sizing:border-box;color:#F8FAFC;box-shadow:0 20px 50px rgba(0,0,0,.6);';
    card.innerHTML =
      '<div style="font-size:18px;font-weight:800;color:#F5C542;margin-bottom:8px;">📤 ' + sd.btn + '</div>' +
      '<div style="font-size:13.5px;line-height:1.5;color:#E5E7EB;margin-bottom:12px;">' + sd.text + '</div>' +
      '<div style="padding:12px;border-radius:12px;background:#070912;border:1px solid rgba(245,197,66,.4);font-size:13px;line-height:1.45;color:#F5C542;word-break:break-all;user-select:text;-webkit-user-select:text;margin-bottom:14px;">' + SHARE_URL + '</div>' +
      '<button id="ksd-share-close" type="button" style="width:100%;min-height:46px;border-radius:12px;border:0;background:linear-gradient(135deg,#F5C542,#D4AF37);color:#070912;font-size:15px;font-weight:800;cursor:pointer;">OK</button>';
    ov.appendChild(card);
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
    card.querySelector('#ksd-share-close').addEventListener('click', function () { ov.remove(); });
    document.body.appendChild(ov);
  };

  window.KSD_SHARE_APP = function () {
    var sd = SHARE_I18N[lang()] || SHARE_I18N.en;
    if (navigator.share) {
      navigator.share({ title: sd.title, text: sd.text, url: SHARE_URL }).catch(function (err) {
        if (!err || err.name !== 'AbortError') window.KSD_SHARE_MODAL();
      });
      return;
    }
    window.KSD_SHARE_MODAL();
  };

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest && e.target.closest('#dk-share-btn, [data-tab="share"]');
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      window.KSD_SHARE_APP();
    }
  }, true);

  function ensureShareButtonInSettings() {
    var lc = document.getElementById('ksd-legal-settings-card');
    if (!lc || !lc.parentElement) return;
    var sd = SHARE_I18N[lang()] || SHARE_I18N.en;
    var btn = document.getElementById('ksd-share-app-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'ksd-share-app-btn';
      btn.type = 'button';
      btn.style.cssText = 'width:100%;min-height:50px;margin-top:14px;border-radius:14px;border:1.5px solid #F5C542;background:rgba(245,197,66,.12);color:#F5C542;font-size:16px;font-weight:800;cursor:pointer;';
      btn.addEventListener('click', window.KSD_SHARE_APP);
      lc.parentElement.insertBefore(btn, lc);
    }
    btn.textContent = '📤 ' + sd.btn;
  }
  setInterval(ensureShareButtonInSettings, 600);
  setTimeout(ensureShareButtonInSettings, 350);


  // === 3-SLOT BOTTOM DOCK: 홈 | 공유 | 설정 (12 languages) ===
  var DOCK_SHARE_LBL = {
    ko:'공유', en:'Share', ja:'共有', 'zh-CN':'分享', 'zh-TW':'分享',
    es:'Compartir', pt:'Compartilhar', fr:'Partager', de:'Teilen', th:'แชร์', vi:'Chia sẻ', id:'Bagikan'
  };
  function ensureDockShareButton() {
    var lbl = DOCK_SHARE_LBL[lang()] || DOCK_SHARE_LBL.en;
    var sp = document.getElementById('dk-share-lbl');
    if (sp) sp.textContent = lbl;
  }
  setInterval(ensureDockShareButton, 500);
  setTimeout(ensureDockShareButton, 150);

/* === CAPACITOR ADMOB NATIVE BRIDGE (Real 15-30s Rewarded Video + Banner on iOS/Android) === */
(function () {
  var cfg = window.KSD_ADMOB_CONFIG || {};
  function getPlatform() {
    try {
      if (window.Capacitor && typeof window.Capacitor.getPlatform === 'function') {
        return window.Capacitor.getPlatform();
      }
    } catch (e) {}
    return 'web';
  }
  function getAdMobPlugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob) || null;
  }
  var initialized = false;
  async function ensureInit() {
    var pl = getAdMobPlugin();
    if (!pl || initialized) return pl;
    try {
      await pl.initialize({ initializeForTesting: false });
      initialized = true;
    } catch (e) {}
    return pl;
  }
  window.KSD_NATIVE_ADMOB = {
    isNative: function () {
      var pf = getPlatform();
      return (pf === 'ios' || pf === 'android') && !!getAdMobPlugin();
    },
    showBanner: async function () {
      var pl = await ensureInit();
      if (!pl) return false;
      var pf = getPlatform();
      var adId = (cfg[pf] && cfg[pf].banner) || '';
      if (!adId) return false;
      try {
        await pl.showBanner({
          adId: adId,
          adSize: 'ADAPTIVE_BANNER',
          position: 'BOTTOM_CENTER',
          margin: 0,
          isTesting: false
        });
        return true;
      } catch (e) { return false; }
    },
    showRewarded: async function () {
      var pl = await ensureInit();
      if (!pl) return { ok: false, fallback: true };
      var pf = getPlatform();
      var adId = (cfg[pf] && cfg[pf].rewarded) || '';
      if (!adId) return { ok: false, fallback: true };
      return new Promise(async function (resolve) {
        var rewarded = false;
        var h1, h2, h3;
        function cleanup() {
          try { h1 && h1.remove(); } catch (e) {}
          try { h2 && h2.remove(); } catch (e) {}
          try { h3 && h3.remove(); } catch (e) {}
        }
        try {
          h1 = await pl.addListener('onRewardedVideoAdReward', function () { rewarded = true; });
          h2 = await pl.addListener('onRewardedVideoAdDismissed', function () { cleanup(); resolve({ ok: rewarded, fallback: false }); });
          h3 = await pl.addListener('onRewardedVideoAdFailedToLoad', function () { cleanup(); resolve({ ok: false, fallback: false }); });
          await pl.prepareRewardVideoAd({ adId: adId, isTesting: false });
          await pl.showRewardVideoAd();
        } catch (e) {
          cleanup();
          resolve({ ok: false, fallback: false });
        }
      });
    }
  };
  document.addEventListener('DOMContentLoaded', function () {
    if (window.KSD_NATIVE_ADMOB.isNative()) {
      window.KSD_NATIVE_ADMOB.showBanner();
    }
  });
})();

