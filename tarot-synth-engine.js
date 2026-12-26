/* K-SAJU DESTINY — 12-Language Direct-Wired Tarot Synthesis Engine v5.0.0
 * - Reads directly from window.KSD_LOCALES[lang].tarot78 (78 × 2 × 12 = 1,872 entries)
 * - No "Card" fallback, no suit-only replacement, 12-language consultation framing
 * - Free 1-card = local engine (0 API cost). Paid 3/5/7/10 = prepared for Claude Haiku 5.5.
 */
(function () {
  'use strict';

  var FRAMES = {
    en: { h:'Tailored Tarot Reading', q:'Your question: ', dirUp:'Upright', dirRev:'Reversed', sum:'Card Balance & Flow', disc:'※ For reflection and entertainment only; future outcomes are not guaranteed.' },
    ko: { h:'맞춤 타로 상담 결과', q:'입력한 질문: ', dirUp:'정방향', dirRev:'역방향', sum:'카드 균형 및 종합 흐름', disc:'※ 타로 해석은 자기 성찰과 참고를 위한 안내이며, 미래의 결과를 단정하지 않습니다.' },
    ja: { h:'パーソナル・タロット鑑定', q:'ご質問：', dirUp:'正位置', dirRev:'逆位置', sum:'カードのバランスと流れ', disc:'※ 本鑑定は自己省察と参考のための案内であり、未来の結果を断定しません。' },
    'zh-CN': { h:'专属塔罗咨询结果', q:'您的问题：', dirUp:'正位', dirRev:'逆位', sum:'牌面平衡与综合走势', disc:'※ 本解读仅供参考与自我反思，不保证未来结果。' },
    'zh-TW': { h:'專屬塔羅諮詢結果', q:'您的問題：', dirUp:'正位', dirRev:'逆位', sum:'牌面平衡與綜合走勢', disc:'※ 本解讀僅供參考與自我反思，不保證未來結果。' },
    es: { h:'Lectura de Tarot Personalizada', q:'Tu pregunta: ', dirUp:'Derecha', dirRev:'Invertida', sum:'Equilibrio y flujo', disc:'※ Solo para reflexión y entretenimiento; no garantiza resultados futuros.' },
    pt: { h:'Leitura de Tarô Personalizada', q:'Sua pergunta: ', dirUp:'Reta', dirRev:'Invertida', sum:'Equilíbrio e fluxo', disc:'※ Apenas para reflexão e entretenimento; não garante resultados futuros.' },
    fr: { h:'Tirage de Tarot Personnalisé', q:'Votre question : ', dirUp:'Droite', dirRev:'Inversée', sum:'Équilibre et tendance', disc:'※ À des fins de réflexion uniquement ; aucun résultat futur garanti.' },
    de: { h:'Persönliche Tarot-Legung', q:'Deine Frage: ', dirUp:'Aufrecht', dirRev:'Umgekehrt', sum:'Balance & Verlauf', disc:'※ Nur zur Reflexion und Unterhaltung; keine Garantie für die Zukunft.' },
    th: { h:'ผลคำทำนายไพ่ทาโรต์เฉพาะคุณ', q:'คำถามของคุณ: ', dirUp:'ตั้งตรง', dirRev:'กลับหัว', sum:'สมดุลและทิศทางของไพ่', disc:'※ เพื่อการไตร่ตรองและความบันเทิงเท่านั้น ไม่รับประกันผลลัพธ์ในอนาคต' },
    vi: { h:'Giải Bài Tarot Cá Nhân Hóa', q:'Câu hỏi của bạn: ', dirUp:'Xuôi', dirRev:'Ngược', sum:'Cân bằng & xu hướng', disc:'※ Chỉ mang tính tham khảo và chiêm nghiệm, không đảm bảo kết quả tương lai.' },
    id: { h:'Bacaan Tarot Personal', q:'Pertanyaan Anda: ', dirUp:'Tegak', dirRev:'Terbalik', sum:'Keseimbangan & arah', disc:'※ Hanya untuk refleksi dan hiburan; tidak menjamin hasil masa depan.' }
  };

  var POS_KO = ['현재 고민의 핵심','지나온 과거','현재 중심','다가올 가능성','숨은 요인','해결 방향','주변 환경','나의 태도','기대와 두려움','최종 방향성'];

  function findLocaleCard(cards, i, lang) {
    var loc = window.KSD_LOCALES && window.KSD_LOCALES[lang];
    var arr = loc && Array.isArray(loc.tarot78) ? loc.tarot78 : null;
    if (!arr || !arr.length) return null;
    var c = cards[i] || {};
    var idx = (typeof c.index === 'number' && c.index >= 0 && c.index < arr.length) ? c.index : -1;
    if (idx < 0 && c.name) {
      for (var k = 0; k < arr.length; k++) {
        if (arr[k].n && c.name.indexOf(arr[k].n) >= 0) { idx = k; break; }
      }
    }
    return idx >= 0 ? arr[idx] : arr[i % arr.length];
  }

  function synthesize(opts) {
    opts = opts || {};
    var lang = opts.lang || localStorage.getItem('ksd2_lang') || localStorage.getItem('ksd_lang') || 'en';
    var f = FRAMES[lang] || FRAMES.en;
    var q = String(opts.question || window.KSD_TAROT_QUESTION || localStorage.getItem('ksd_tarot_q') || '').trim();
    var cards = Array.isArray(opts.cards) && opts.cards.length ? opts.cards : [];
    var n = cards.length || 1;
    var revCount = 0;

    var blocks = [];
    if (q) blocks.push(f.q + '“' + q + '”');

    cards.forEach(function (c, i) {
      var rev = !!(c && c.reversed);
      if (rev) revCount++;
      var lc = findLocaleCard(cards, i, lang);
      var cardName = (lc && lc.n) ? lc.n : ((c && c.name) ? c.name : ('#' + (i + 1)));
      var m22 = (lang === 'ko' && ((window.KSD_TAROT_MAJOR22_KO && window.KSD_TAROT_MAJOR22_KO[cardName]) || (window.KSD_TAROT_MINOR56_KO && window.KSD_TAROT_MINOR56_KO[cardName]))) || null;
      var cardBody = m22 ? (rev ? m22.r : m22.u) : (lc ? (rev ? lc.r : lc.u) : (cardName + ' (' + (rev ? f.dirRev : f.dirUp) + ')'));
      var posLbl = (lang === 'ko' && n > 1 && POS_KO[i]) ? ('[' + POS_KO[i] + '] ') : '';
      blocks.push(posLbl + cardName + ' (' + (rev ? f.dirRev : f.dirUp) + ')\n' + cardBody);
    });

    blocks.push(f.sum + ': ' + f.dirUp + ' ' + (n - revCount) + ' / ' + f.dirRev + ' ' + revCount);

    window.LAST_TAROT_AI_PAYLOAD = { model: 'claude-haiku-5-5', spreadCount: n, lang: lang, questionPresent: !!q, cards: cards };
    return {
      ok: true,
      headline: f.h + ' (' + n + ')',
      body: blocks.join('\n\n'),
      disclaimer: f.disc
    };
  }

  window.KSD_TAROT_SYNTH = { version: '5.0.0', synthesize: synthesize };

  window.KSD_RENDER_TAROT_TAILORED = function (cardsHint) {
    var box = document.getElementById('ksd-tarot-synth-box');
    if (!box) return;
    var r = synthesize({ cards: cardsHint || [] });
    box.innerHTML =
      '<div style="margin-top:14px;padding:18px 16px;border-radius:16px;background:rgba(14,18,34,.96);border:1px solid rgba(245,197,66,.45)">' +
        '<div style="font-family:Hahmlet,serif;font-size:19px;font-weight:800;color:#F5C542;margin-bottom:10px">' + r.headline + '</div>' +
        '<div style="font-size:15.5px;line-height:1.72;color:#F1F5F9;white-space:pre-line">' + r.body + '</div>' +
        '<div style="font-size:12.5px;color:#CBD5E1;opacity:.85;margin-top:12px">' + r.disclaimer + '</div>' +
      '</div>';
  };
})();
