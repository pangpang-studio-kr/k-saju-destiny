window.KSD_LIVE_PAYMENTS_ENABLED = false;
window.KSD_FREE_AD_MODEL = true;
window.KSD_LIVE_AI_CONNECTED = false; // Live paid checkout blocked until Claude API + real receipt check are enabled
/* K-SAJU DESTINY — Step 11 Commerce, Subscriptions, Verified Reviews & Ad Policy Engine v1.0.0
 * SANDBOX / TEST MODE ONLY — No real card data is stored or charged until Apple IAP / Google Play Billing / PG server verification is connected.
 * Zero fake reviews, zero fake discounts, zero celebrity content, zero voice APIs.
 */
(function (global) {
  'use strict';

  // Admin-configurable SKU pricing catalog (KRW + USD display reference, future admin API override ready)
  var PRICE_CATALOG = [
    { id:'basic_saju',   cat:'saju',    krw:0,    usd:0,    ko:'기본 사주',       en:'Basic Saju',             ja:'基本四柱推命', 'zh-CN':'基础八字', ch:1 },
    { id:'daily_fortune',cat:'saju',    krw:0,    usd:0,    ko:'오늘의 운세',     en:'Daily Fortune',          ja:'今日の運勢',   'zh-CN':'今日运势', ch:1 },
    { id:'wealth',       cat:'saju',    krw:3900, usd:2.99, ko:'재물운',          en:'Wealth Reading',         ja:'金運',         'zh-CN':'财运解读', ch:5 },
    { id:'love',         cat:'saju',    krw:3900, usd:2.99, ko:'연애운',          en:'Love Reading',           ja:'恋愛運',       'zh-CN':'恋爱运',   ch:5 },
    { id:'career',       cat:'saju',    krw:3900, usd:2.99, ko:'직업운',          en:'Career Reading',         ja:'仕事運',       'zh-CN':'职业运',   ch:5 },
    { id:'business',     cat:'saju',    krw:4900, usd:3.99, ko:'사업운',          en:'Business Reading',       ja:'事業運',       'zh-CN':'事业运',   ch:6 },
    { id:'reunion',      cat:'saju',    krw:4900, usd:3.99, ko:'재회운',          en:'Reunion Reflection',     ja:'復縁',         'zh-CN':'复合解读', ch:6 },
    { id:'match_couple', cat:'match',   krw:4900, usd:3.99, ko:'커플 궁합',       en:'Couple Match',           ja:'カップル相性', 'zh-CN':'情侣合盘', ch:6 },
    { id:'match_ideal',  cat:'match',   krw:3900, usd:2.99, ko:'이상형 궁합',     en:'Ideal Partner Match',    ja:'理想の相性',   'zh-CN':'理想型合盘', ch:5 },
    { id:'match_friend', cat:'match',   krw:2900, usd:1.99, ko:'친구 궁합',       en:'Friend Match',           ja:'友人相性',     'zh-CN':'朋友合盘', ch:4 },
    { id:'match_family', cat:'match',   krw:2900, usd:1.99, ko:'가족 궁합',       en:'Family Match',           ja:'家族相性',     'zh-CN':'家庭合盘', ch:4 },
    { id:'match_work',   cat:'match',   krw:2900, usd:1.99, ko:'직장 동료 궁합',  en:'Coworker Match',         ja:'同僚相性',     'zh-CN':'同事合盘', ch:4 },
    { id:'destiny_mate', cat:'match',   krw:4900, usd:3.99, ko:'운명적인 배우자', en:'Future Spouse Reading',  ja:'運命の伴侶',   'zh-CN':'命定伴侣', ch:6 },
    { id:'marriage',     cat:'saju',    krw:5900, usd:4.49, ko:'결혼운',          en:'Marriage Reading',       ja:'結婚運',       'zh-CN':'婚姻运',   ch:7 },
    { id:'newyear_2027', cat:'saju',    krw:5900, usd:4.49, ko:'신년운세',        en:'2027 Yearly Outlook',    ja:'2027年運勢',   'zh-CN':'2027年运', ch:8 },
    { id:'decade_luck',  cat:'saju',    krw:6900, usd:4.99, ko:'10년 대운',       en:'10-Year Major Luck',     ja:'10年大運',     'zh-CN':'十年大运', ch:10 },
    { id:'lifetime',     cat:'saju',    krw:9900, usd:7.49, ko:'평생 사주',       en:'Lifetime Four Pillars',  ja:'生涯四柱推命', 'zh-CN':'一生八字', ch:15 },
    { id:'tarot_1',      cat:'tarot',   krw:0,    usd:0,    ko:'타로 1장',        en:'Tarot 1-Card',           ja:'タロット1枚',  'zh-CN':'塔罗1张',  ch:1 },
    { id:'tarot_3',      cat:'tarot',   krw:990,  usd:0.99, ko:'타로 3장',        en:'Tarot 3-Card',           ja:'タロット3枚',  'zh-CN':'塔罗3张',  ch:3 },
    { id:'tarot_5',      cat:'tarot',   krw:1900, usd:1.49, ko:'타로 5장',        en:'Tarot 5-Card',           ja:'タロット5枚',  'zh-CN':'塔罗5张',  ch:5 },
    { id:'tarot_7',      cat:'tarot',   krw:2900, usd:1.99, ko:'타로 7장',        en:'Tarot 7-Card',           ja:'タロット7枚',  'zh-CN':'塔罗7张',  ch:7 },
    { id:'tarot_10',     cat:'tarot',   krw:3900, usd:2.99, ko:'타로 10장',       en:'Tarot 10-Card Celtic',   ja:'タロット10枚', 'zh-CN':'塔罗10张', ch:10 }
  ];

  var SUBSCRIPTIONS = [
    { id:'sub_monthly', krw:9900,  usd:6.99, ko:'월간 구독', en:'Monthly Plan', ja:'月額プラン', 'zh-CN':'月度订阅',
      perks:['광고 완전 제거','구독자 전용 운세','월 30회 AI 텍스트 상담','월간 프리미엄 리포트 1건'] },
    { id:'sub_yearly',  krw:59000, usd:42.99, ko:'연간 구독', en:'Annual Plan', ja:'年額プラン', 'zh-CN':'年度订阅',
      perks:['광고 완전 제거','구독자 전용 운세','월 50회 AI 텍스트 상담','월간 프리미엄 리포트 1건','자동 갱신 · 언제든 해지 가능'] }
  ];

  var STORE_PURCHASES = 'ksd11_purchases';
  var STORE_REVIEWS   = 'ksd11_reviews';
  var STORE_SUB       = 'ksd11_subscription';
  var AD_APPROVED     = false; // Strictly false until AdSense / AdMob approval!

  function loadJson(k, fb){ try { return JSON.parse(localStorage.getItem(k) || 'null') || fb; } catch(e){ return fb; } }
  function saveJson(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  function getLang(){ var l = localStorage.getItem('ksd2_lang') || 'en'; return l === 'zh' ? 'zh-CN' : l; }
  function itemName(it){ var l = getLang(); return it[l] || (l==='ko'?it.ko:it.en); }
  function fmtPrice(it){
    var l = getLang();
    if (!it.krw) return l==='ko'?'무료':(l==='ja'?'無料':(l==='zh-CN'?'免费':'Free'));
    return l==='ko' ? (it.krw.toLocaleString()+'원') : ('$'+it.usd.toFixed(2)+' ('+it.krw.toLocaleString()+'원)');
  }

  function hasPurchased(skuId){
    var list = loadJson(STORE_PURCHASES, []);
    return list.some(function(p){ return p.skuId === skuId && p.status === 'paid_test'; });
  }
  function isSubscriber(){
    var s = loadJson(STORE_SUB, null);
    return !!(s && s.active);
  }
  function canShowAd(screen){
    if (!AD_APPROVED) return false;
    if (isSubscriber()) return false;
    if (screen === 'checkout' || screen === 'paid_report' || screen === 'ai_chat') return false;
    return true;
  }

  // Test-mode purchase (strictly NO real card info, NO live billing, prevents duplicates!)
  function testPurchase_blocked() { return { ok:false, msg:'유료 AI 서버 및 실결제 연동 준비 중입니다. 현재는 무료 1장 타로와 무료 운세를 이용해 주세요.' }; }
  function testPurchase(skuId){
    var it = PRICE_CATALOG.find(function(x){ return x.id === skuId; }) || SUBSCRIPTIONS.find(function(x){ return x.id === skuId; });
    if (!it) return { ok:false, msg:'상품 없음' };
    if (hasPurchased(skuId)) return { ok:true, duplicate:true, msg:'이미 구매 완료된 상품입니다 (중복 결제 방지됨)' };
    var list = loadJson(STORE_PURCHASES, []);
    list.unshift({
      skuId: skuId,
      title: itemName(it),
      krw: it.krw,
      usd: it.usd,
      status: 'paid_test',
      mode: 'SANDBOX_TEST_NO_CHARGE',
      at: new Date().toISOString().slice(0,16).replace('T',' ')
    });
    saveJson(STORE_PURCHASES, list);
    if (skuId.indexOf('sub_') === 0) saveJson(STORE_SUB, { id:skuId, active:true, mode:'SANDBOX_TEST', at:new Date().toISOString() });
    return { ok:true, duplicate:false, msg:'[테스트 완료] 실제 과금 0원 · 잠금 해제됨' };
  }

  function testRefund(skuId){
    var list = loadJson(STORE_PURCHASES, []).map(function(p){
      if (p.skuId === skuId && p.status === 'paid_test') return Object.assign({}, p, { status:'refunded_test' });
      return p;
    });
    saveJson(STORE_PURCHASES, list);
    if (skuId.indexOf('sub_') === 0) saveJson(STORE_SUB, { active:false });
    return { ok:true, msg:'[테스트 환불] 처리 완료' };
  }

  // Verified Review System (ONLY buyers with matching purchase record! Zero fake reviews!)
  function getReviews(skuId){
    var all = loadJson(STORE_REVIEWS, []);
    return skuId ? all.filter(function(r){ return r.skuId === skuId; }) : all;
  }
  function addReview(skuId, stars, text, nick){
    if (!hasPurchased(skuId)) return { ok:false, msg:'실제 구매(테스트 결제 포함) 후에만 구매 인증 리뷰를 남길 수 있습니다.' };
    if (!stars || stars < 1 || stars > 5) return { ok:false, msg:'별점은 1~5점 사이여야 합니다.' };
    var all = loadJson(STORE_REVIEWS, []);
    all.unshift({
      id:'rv_'+Date.now(), skuId:skuId, stars:stars,
      nick:(nick||'익명').slice(0,16), text:(text||'').slice(0,300),
      verified:true, at:new Date().toISOString().slice(0,10)
    });
    saveJson(STORE_REVIEWS, all);
    return { ok:true };
  }
  function deleteReview(id){
    saveJson(STORE_REVIEWS, loadJson(STORE_REVIEWS, []).filter(function(r){ return r.id !== id; }));
  }

  function renderStorePanel(){
    var host = document.getElementById('view-vault');
    if (!host) return;
    var old = document.getElementById('ksd11-panel');
    if (old) old.remove();

    var purchases = loadJson(STORE_PURCHASES, []);
    var allRevs = getReviews();
    var box = document.createElement('section');
    box.id = 'ksd11-panel';
    box.style.cssText = 'margin:14px 16px 130px;padding:16px;border-radius:16px;background:rgba(14,18,32,.92);border:1px solid rgba(232,213,163,.28);color:#F3E6C3;font-size:13px;';

    var skuRows = PRICE_CATALOG.map(function(it){
      var owned = hasPurchased(it.id);
      return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid rgba(232,213,163,.12);gap:8px">' +
        '<div><div style="font-weight:700">'+itemName(it)+'</div><div style="font-size:11px;color:#B8C2D8">'+it.ch+'ch · '+fmtPrice(it)+'</div></div>' +
        (it.krw===0
          ? '<span style="font-size:11px;color:#8BE28B;font-weight:700">무료 이용</span>'
          : (owned
              ? '<div style="display:flex;gap:6px"><span style="font-size:11px;color:#F5C542;font-weight:700">✓ 보유</span><button data-refund="'+it.id+'" style="font-size:11px;padding:4px 8px;border-radius:8px;border:1px solid rgba(255,110,110,.45);background:transparent;color:#FF9C9C">환불</button></div>'
              : '<button data-buy="'+it.id+'" style="font-size:11px;padding:6px 10px;border-radius:8px;border:none;background:linear-gradient(135deg,#F5C542,#C99E2C);color:#0B0D16;font-weight:800">테스트 결제</button>')) +
      '</div>';
    }).join('');

    var subRows = SUBSCRIPTIONS.map(function(s){
      var owned = hasPurchased(s.id);
      return '<div style="padding:10px;margin:8px 0;border-radius:12px;background:rgba(245,197,66,.08);border:1px solid rgba(245,197,66,.32)">' +
        '<div style="display:flex;justify-content:space-between;font-weight:800"><span>'+itemName(s)+'</span><span>'+fmtPrice(s)+'</span></div>' +
        '<div style="font-size:11px;color:#D6DCE8;margin:4px 0 8px">'+s.perks.join(' · ')+'</div>' +
        (owned ? '<span style="color:#F5C542;font-size:11px;font-weight:700">✓ 테스트 구독 활성</span>' :
          '<button data-buy="'+s.id+'" style="width:100%;padding:8px;border-radius:10px;border:none;background:linear-gradient(135deg,#F5C542,#C99E2C);color:#0B0D16;font-weight:800">테스트 구독 시작 (과금 0원)</button>') +
      '</div>';
    }).join('');

    var revHtml = allRevs.length === 0
      ? '<div style="font-size:12px;color:#A7B2C8;padding:8px 0">아직 등록된 구매 인증 리뷰가 없습니다. 첫 번째 리뷰를 남겨 주세요! (허위 리뷰 생성 금지)</div>'
      : allRevs.map(function(r){
          return '<div style="padding:8px 0;border-bottom:1px solid rgba(232,213,163,.12)">' +
            '<div style="display:flex;justify-content:space-between;font-size:11px"><span style="color:#F5C542">'+'★'.repeat(r.stars)+'☆'.repeat(5-r.stars)+' · 구매인증</span><span>'+r.nick+' · '+r.at+'</span></div>' +
            '<div style="margin-top:4px;font-size:12px">'+r.text+'</div>' +
            '<button data-del-rv="'+r.id+'" style="margin-top:4px;font-size:10px;color:#FF9C9C;background:none;border:none;padding:0">삭제</button>' +
          '</div>';
        }).join('');

    box.innerHTML =
      '<div style="font-size:15px;font-weight:800;color:#F5C542;margin-bottom:4px">11단계 · 결제 / 구독 / 리뷰 (SANDBOX 테스트 모드)</div>' +
      '<div style="font-size:11px;color:#B8C2D8;margin-bottom:10px">※ Apple IAP / Google Play Billing / 광고 승인 전 <b>실제 과금 0원 테스트 모드</b>입니다. 카드 정보는 저장하지 않습니다.</div>' +
      '<div style="font-size:11px;color:#8BE28B;margin-bottom:8px">광고 승인 상태: 미승인(빈 광고 숨김) · 연예인 궁합: 완전 제외 · 음성 API: 0건</div>' +
      '<h4 style="margin:10px 0 4px;color:#E8D5A3">구독 상품</h4>' + subRows +
      '<h4 style="margin:12px 0 4px;color:#E8D5A3">전체 상품 가격표 (22개 · 관리자 수정 가능)</h4>' + skuRows +
      '<h4 style="margin:14px 0 4px;color:#E8D5A3">구매 인증 리뷰 ('+allRevs.length+'건)</h4>' + revHtml +
      '<div style="margin-top:10px;display:flex;gap:6px">' +
        '<input id="ksd11-rv-txt" placeholder="구매 완료 상품 리뷰 입력..." style="flex:1;padding:7px;border-radius:8px;border:1px solid rgba(232,213,163,.3);background:#0A0D18;color:#F3E6C3;font-size:12px">' +
        '<button id="ksd11-rv-btn" style="padding:7px 12px;border-radius:8px;border:none;background:#F5C542;color:#0B0D16;font-weight:800;font-size:12px">등록</button>' +
      '</div>';

    host.appendChild(box);

    box.querySelectorAll('[data-buy]').forEach(function(b){
      b.onclick = function(){ var r = testPurchase(b.getAttribute('data-buy')); if(window.toast) toast(r.msg); renderStorePanel(); };
    });
    box.querySelectorAll('[data-refund]').forEach(function(b){
      b.onclick = function(){ var r = testRefund(b.getAttribute('data-refund')); if(window.toast) toast(r.msg); renderStorePanel(); };
    });
    box.querySelectorAll('[data-del-rv]').forEach(function(b){
      b.onclick = function(){ deleteReview(b.getAttribute('data-del-rv')); renderStorePanel(); };
    });
    var rvBtn = box.querySelector('#ksd11-rv-btn');
    if (rvBtn) rvBtn.onclick = function(){
      var paid = purchases.find(function(p){ return p.status === 'paid_test'; });
      var txt = (box.querySelector('#ksd11-rv-txt').value || '').trim();
      if (!paid) { if(window.toast) toast('테스트 결제를 먼저 완료해야 리뷰 작성이 가능합니다.'); return; }
      if (!txt) return;
      var res = addReview(paid.skuId, 5, txt, '고객');
      if (!res.ok && window.toast) toast(res.msg);
      renderStorePanel();
    };
  }

  global.KSD_COMMERCE = {
    PRICE_CATALOG: PRICE_CATALOG,
    SUBSCRIPTIONS: SUBSCRIPTIONS,
    AD_APPROVED: AD_APPROVED,
    hasPurchased: hasPurchased,
    isSubscriber: isSubscriber,
    canShowAd: canShowAd,
    testPurchase: testPurchase,
    testRefund: testRefund,
    getReviews: getReviews,
    addReview: addReview,
    renderStorePanel: renderStorePanel
  };

  document.addEventListener('DOMContentLoaded', function(){ setTimeout(renderStorePanel, 300); });
  document.addEventListener('click', function(ev){
    if (ev.target && ev.target.closest('[data-tab="vault"], #tab-vault, #dk-vault')) {
      setTimeout(renderStorePanel, 120);
    }
  });
})(window);
