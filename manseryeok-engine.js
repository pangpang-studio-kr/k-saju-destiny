/* K-SAJU DESTINY — Deterministic Manseryeok & Four Pillars Engine v1.0.0
 * Zero external API calls. Pure astronomical/traditional calculations.
 * Accuracy: Julian Day Number (exact day pillar), Meeus apparent solar longitude (~0.01 deg / ~15 min),
 * Wu-Hu-Dun month pillar, Wu-Shu-Dun hour pillar, Ten Gods, Hidden Stems, 12 Stages, Daeun, Seun.
 * Supported Solar Year Range: 1900 - 2100.
 * Honest Note: Korean lunar <-> solar table & historical DST database are marked pending KASI JSON import.
 */
(function (global) {
  'use strict';

  var ENGINE_META = {
    version: '2.0.0',
    supportedYears: [1900, 2100],
    defaultYearRule: 'Ipchun (315 deg solar longitude)',
    defaultMonthRule: '12 Jeol solar longitude boundaries',
    defaultJasiRule: 'midnight',
    lunarConversionStatus: 'pending_kasi_table',
    historicalDstStatus: 'manual_offset_or_std_default'
  };

  var STEMS = ['갑','을','병','정','무','기','경','신','임','계'];
  var STEMS_H = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
  var STEM_EL = [0,0,1,1,2,2,3,3,4,4]; // 0:Wood 1:Fire 2:Earth 3:Metal 4:Water
  var STEM_YY = [1,0,1,0,1,0,1,0,1,0]; // 1:Yang 0:Yin

  var BRANCHES = ['자','축','인','묘','진','사','오','미','신','유','술','해'];
  var BRANCHES_H = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
  var BRANCH_EL = [4,2,0,0,2,1,1,2,3,3,2,4];
  var BRANCH_YY = [1,0,1,0,1,0,1,0,1,0,1,0]; // Traditional parity (자=양수, 해=음수 note in commentary)

  // Hidden Stems (지장간: 여기, 중기, 본기)
  var HIDDEN_STEMS = [
    [9],          // 자: 계
    [9,7,5],      // 축: 계, 신, 기
    [4,2,0],      // 인: 무, 병, 갑
    [1],          // 묘: 을
    [1,9,4],      // 진: 을, 계, 무
    [4,6,2],      // 사: 무, 경, 병
    [2,5,3],      // 오: 병, 기, 정
    [3,1,5],      // 미: 정, 을, 기
    [4,8,6],      // 신: 무, 임, 경
    [7],          // 유: 신
    [7,3,4],      // 술: 신, 정, 무
    [4,0,8]       // 해: 무, 갑, 임
  ];

  var ELEMENTS = [
    { key:'wood',  ko:'목', han:'木', en:'Wood',  color:'#38B26C', meaning:'성장과 발전' },
    { key:'fire',  ko:'화', han:'火', en:'Fire',  color:'#E5534B', meaning:'열정과 표현' },
    { key:'earth', ko:'토', han:'土', en:'Earth', color:'#F5C542', meaning:'안정과 균형' },
    { key:'metal', ko:'금', han:'金', en:'Metal', color:'#D8DEE9', meaning:'질서와 결단' },
    { key:'water', ko:'수', han:'水', en:'Water', color:'#4C9AFF', meaning:'지혜와 유연성' }
  ];

  var TEN_GODS = ['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인'];
  var STAGES_12 = ['장생','목욕','관대','건록','제왕','쇠','병','사','묘','절','태','양'];
  var STAGE_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3]; // 장생 지지 index for each Day Stem (갑=해, 을=오, ...)

  var SOLAR_TERMS = [
    '춘분','청명','곡우','입하','소만','망종','하지','소서','대서','입추','처서','백로',
    '추분','한로','상강','입동','소설','대설','동지','소한','대한','입춘','우수','경칩'
  ];

  var CITIES = [
    { id:'seoul', name:'서울 (Seoul)', tz:9, lon:126.98, lat:37.57 },
    { id:'busan', name:'부산 (Busan)', tz:9, lon:129.04, lat:35.18 },
    { id:'tokyo', name:'도쿄 (Tokyo)', tz:9, lon:139.69, lat:35.69 },
    { id:'beijing', name:'베이징 (Beijing)', tz:8, lon:116.41, lat:39.90 },
    { id:'taipei', name:'타이베이 (Taipei)', tz:8, lon:121.56, lat:25.03 },
    { id:'nyc', name:'뉴욕 (New York)', tz:-5, lon:-74.01, lat:40.71 },
    { id:'la', name:'로스앤젤레스 (LA)', tz:-8, lon:-118.24, lat:34.05 },
    { id:'london', name:'런던 (London)', tz:0, lon:-0.13, lat:51.51 },
    { id:'paris', name:'파리 (Paris)', tz:1, lon:2.35, lat:48.86 },
    { id:'berlin', name:'베를린 (Berlin)', tz:1, lon:13.40, lat:52.52 },
    { id:'bangkok', name:'방콕 (Bangkok)', tz:7, lon:100.50, lat:13.76 },
    { id:'hanoi', name:'하노이 (Hanoi)', tz:7, lon:105.85, lat:21.03 },
    { id:'jakarta', name:'자카르타 (Jakarta)', tz:7, lon:106.85, lat:-6.21 },
    { id:'sydney', name:'시드니 (Sydney)', tz:10, lon:151.21, lat:-33.87 },
    { id:'saopaulo', name:'상파울루 (São Paulo)', tz:-3, lon:-46.63, lat:-23.55 }
  ];

  var STEM_COMBINE = [[0,5,'토'],[1,6,'금'],[2,7,'수'],[3,8,'목'],[4,9,'화']];
  var BRANCH_SIX = [[0,1,'토'],[2,11,'목'],[3,10,'화'],[4,9,'금'],[5,8,'수'],[6,7,'토']];
  var BRANCH_CLASH = [[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];
  var NOBLE_MAP = { 0:[1,7], 4:[1,7], 6:[1,7], 1:[0,8], 5:[0,8], 2:[11,9], 3:[11,9], 7:[6,2], 8:[5,3], 9:[5,3] };

  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12);
    var yy = y + 4800 - a;
    var mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }

  function isValidSolarDate(y, m, d) {
    if (y < ENGINE_META.supportedYears[0] || y > ENGINE_META.supportedYears[1]) return false;
    var dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && (dt.getUTCMonth() + 1) === m && dt.getUTCDate() === d;
  }

  function solarLonDeg(utcMs) {
    var jd = utcMs / 86400000 + 2440587.5;
    var n = jd - 2451545.0;
    var L = (280.460 + 0.9856474 * n) % 360;
    if (L < 0) L += 360;
    var g = ((357.528 + 0.9856003 * n) % 360) * Math.PI / 180;
    var lam = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) % 360;
    return lam < 0 ? lam + 360 : lam;
  }

  function dayPillarIdx(y, m, d) {
    return ((jdn(y, m, d) - 2451545 + 54) % 60 + 60) % 60;
  }

  function yearPillarIdx(utcMs, year) {
    var lam = solarLonDeg(utcMs);
    var dt = new Date(utcMs);
    var effYear = year;
    if ((dt.getUTCMonth() + 1) <= 2 && lam < 315 && lam >= 260) effYear -= 1;
    return ((effYear - 4) % 60 + 60) % 60;
  }

  function monthPillarIdx(utcMs, year) {
    var yp = yearPillarIdx(utcMs, year);
    var ys = yp % 10;
    var lam = solarLonDeg(utcMs);
    var mOrd = Math.floor((((lam - 315) % 360) + 360) % 360 / 30); // 0=인..11=축
    var mb = (2 + mOrd) % 12;
    var ms = ((ys % 5) * 2 + 2 + mOrd) % 10;
    for (var k = 0; k < 60; k++) {
      if (k % 10 === ms && k % 12 === mb) return k;
    }
    return 0;
  }

  function hourPillarIdx(dayStem, hour) {
    var hb = Math.floor((hour + 1) / 2) % 12;
    var hs = ((dayStem % 5) * 2 + hb) % 10;
    for (var k = 0; k < 60; k++) {
      if (k % 10 === hs && k % 12 === hb) return k;
    }
    return 0;
  }

  function getTenGod(dayStem, targetStem) {
    var de = STEM_EL[dayStem], te = STEM_EL[targetStem];
    var sameYY = STEM_YY[dayStem] === STEM_YY[targetStem];
    var diff = (te - de + 5) % 5;
    if (diff === 0) return sameYY ? '비견' : '겁재';
    if (diff === 1) return sameYY ? '식신' : '상관';
    if (diff === 2) return sameYY ? '편재' : '정재';
    if (diff === 3) return sameYY ? '편관' : '정관';
    return sameYY ? '편인' : '정인';
  }

  function getStage12(dayStem, branchIdx) {
    var start = STAGE_START[dayStem];
    var forward = STEM_YY[dayStem] === 1;
    var step = forward ? (branchIdx - start + 12) % 12 : (start - branchIdx + 12) % 12;
    return STAGES_12[step];
  }

  function findDaysToJeol(utcMs, forward) {
    var curLam = solarLonDeg(utcMs);
    var curBand = Math.floor((((curLam - 315) % 360) + 360) % 360 / 30);
    var targetLon = forward ? (315 + (curBand + 1) * 30) % 360 : (315 + curBand * 30) % 360;
    var stepMs = (forward ? 1 : -1) * 3600000 * 2; // 2-hour scan
    var t = utcMs;
    for (var i = 0; i < 420; i++) {
      t += stepMs;
      var l = solarLonDeg(t);
      var diff = ((l - targetLon + 540) % 360) - 180;
      if ((forward && diff >= 0) || (!forward && diff <= 0)) {
        return Math.abs(t - utcMs) / 86400000;
      }
    }
    return 15;
  }

  function formatPillar(idx, dayStem) {
    var s = idx % 10, b = idx % 12;
    return {
      idx: idx,
      stemIdx: s,
      branchIdx: b,
      stem: STEMS[s],
      stemH: STEMS_H[s],
      branch: BRANCHES[b],
      branchH: BRANCHES_H[b],
      text: STEMS[s] + BRANCHES[b],
      hanja: STEMS_H[s] + BRANCHES_H[b],
      stemEl: ELEMENTS[STEM_EL[s]],
      branchEl: ELEMENTS[BRANCH_EL[b]],
      stemGod: dayStem != null ? getTenGod(dayStem, s) : '',
      hidden: HIDDEN_STEMS[b].map(function (hs) {
        return { stem: STEMS[hs], hanja: STEMS_H[hs], god: dayStem != null ? getTenGod(dayStem, hs) : '', el: ELEMENTS[STEM_EL[hs]].ko };
      }),
      stage12: dayStem != null ? getStage12(dayStem, b) : ''
    };
  }


  function getVerifiedData() {
    return (typeof window !== 'undefined' && window.MANSERYEOK_VERIFIED_DATA) || null;
  }

  function getKoreaTzInfo(y, m, d) {
    var vd = getVerifiedData();
    if (!vd || !vd.KR_TZ_HISTORY) return { offMin: 540, dstMin: 0, source: 'default-utc+9' };
    var ymd = y * 10000 + m * 100 + d;
    var chosen = vd.KR_TZ_HISTORY[0];
    for (var i = 0; i < vd.KR_TZ_HISTORY.length; i++) {
      if (vd.KR_TZ_HISTORY[i][0] <= ymd) chosen = vd.KR_TZ_HISTORY[i];
      else break;
    }
    return { offMin: chosen[1], dstMin: chosen[2], source: 'IANA Asia/Seoul' };
  }

  function lunarToSolar(y, m, d, isLeap) {
    var vd = getVerifiedData();
    if (!vd || !vd.LUNAR_YEARS) return { ok: false, error: '음력 검증 테이블(manseryeok-data.js)이 로드되지 않았습니다.' };
    var rec = vd.LUNAR_YEARS[String(y)];
    if (!rec) return { ok: false, error: '음력 지원 범위(1900~2050년) 밖의 연도입니다.' };
    var sny = rec[0], leapM = rec[1], mask = rec[2];
    if (isLeap && m !== leapM) {
      return { ok: false, error: y + '년에는 윤' + m + '월이 존재하지 않습니다.' + (leapM ? ' (윤' + leapM + '월)' : '') };
    }
    if (m < 1 || m > 12 || d < 1 || d > 30) return { ok: false, error: '유효하지 않은 음력 월/일입니다.' };
    var sy = Math.floor(sny / 10000), sm = Math.floor((sny / 100) % 100), sd = sny % 100;
    var base = Date.UTC(sy, sm - 1, sd);
    var offset = 0, idx = 0, found = false;
    for (var cm = 1; cm <= 12; cm++) {
      var days = (mask & (1 << idx)) ? 30 : 29;
      idx++;
      if (cm === m && !isLeap) {
        if (d > days) return { ok: false, error: '음력 ' + y + '년 ' + m + '월은 ' + days + '일까지 있습니다.' };
        offset += (d - 1); found = true; break;
      }
      offset += days;
      if (cm === leapM) {
        var ldays = (mask & (1 << idx)) ? 30 : 29;
        idx++;
        if (cm === m && isLeap) {
          if (d > ldays) return { ok: false, error: '음력 ' + y + '년 윤' + m + '월은 ' + ldays + '일까지 있습니다.' };
          offset += (d - 1); found = true; break;
        }
        offset += ldays;
      }
    }
    if (!found) return { ok: false, error: '음력 변환에 실패했습니다.' };
    var dt = new Date(base + offset * 86400000);
    return { ok: true, year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1, day: dt.getUTCDate() };
  }

  function solarToLunar(y, m, d) {
    var vd = getVerifiedData();
    if (!vd || !vd.LUNAR_YEARS) return null;
    var target = Date.UTC(y, m - 1, d);
    for (var ly = y; ly >= y - 1; ly--) {
      var rec = vd.LUNAR_YEARS[String(ly)];
      if (!rec) continue;
      var sny = rec[0], leapM = rec[1], mask = rec[2];
      var base = Date.UTC(Math.floor(sny / 10000), Math.floor((sny / 100) % 100) - 1, sny % 100);
      var diff = Math.round((target - base) / 86400000);
      if (diff < 0) continue;
      var idx = 0;
      for (var cm = 1; cm <= 12; cm++) {
        var days = (mask & (1 << idx)) ? 30 : 29; idx++;
        if (diff < days) return { year: ly, month: cm, day: diff + 1, isLeapMonth: false };
        diff -= days;
        if (cm === leapM) {
          var ldays = (mask & (1 << idx)) ? 30 : 29; idx++;
          if (diff < ldays) return { year: ly, month: cm, day: diff + 1, isLeapMonth: true };
          diff -= ldays;
        }
      }
    }
    return null;
  }

  function calculate(input) {
    var y = parseInt(input.year, 10);
    var m = parseInt(input.month, 10);
    var d = parseInt(input.day, 10);
    var calType = input.calendarType || 'solar';
    var isLeap = !!input.isLeapMonth;
    var lunarInput = null;
    if (calType === 'lunar') {
      var conv = lunarToSolar(y, m, d, isLeap);
      if (!conv.ok) return { ok: false, error: conv.error };
      lunarInput = { year: y, month: m, day: d, isLeapMonth: isLeap };
      y = conv.year; m = conv.month; d = conv.day;
    }
    if (!isValidSolarDate(y, m, d)) {
      return { ok: false, error: '지원 범위(1900~2100년) 밖이거나 유효하지 않은 날짜입니다.' };
    }
    var noCity = (!input.cityId || input.cityId === 'none' || input.cityId === 'local');
    var city = noCity ? { id:'none', name:'local', tz:0, lon:0, lat:0 } : (CITIES.filter(function (c) { return c.id === input.cityId; })[0] || { id:'none', name:'local', tz:0, lon:0, lat:0 });
    var krTz = null;
    var dstMin = 0;
    var tzOffset = typeof input.tzOffset === 'number' ? input.tzOffset : city.tz;
    if (!noCity && typeof input.tzOffset !== 'number' && (city.id === 'seoul' || city.id === 'busan')) {
      krTz = getKoreaTzInfo(y, m, d);
      tzOffset = krTz.offMin / 60;
      dstMin = krTz.dstMin;
    }
    var unknownTime = !!input.unknownTime;
    var hour = unknownTime ? 12 : (parseInt(input.hour, 10) || 0);
    var minute = unknownTime ? 0 : (parseInt(input.minute, 10) || 0);
    var useSolarTime = input.useSolarTime !== false;
    var jasiRule = input.jasiRule || 'midnight'; // midnight | 23h | yajasi
    var gender = input.gender || 'M'; // M | F

    // Longitude correction relative to city standard meridian
    var stdMeridian = tzOffset * 15;
    var lonCorrMin = (!noCity && useSolarTime) ? Math.round((city.lon - stdMeridian) * 4) : 0;
    var localTotalMin = hour * 60 + minute + lonCorrMin;
    var adjDayShift = 0;
    while (localTotalMin < 0) { localTotalMin += 1440; adjDayShift -= 1; }
    while (localTotalMin >= 1440) { localTotalMin -= 1440; adjDayShift += 1; }
    var adjHour = Math.floor(localTotalMin / 60);
    var adjMin = localTotalMin % 60;

    // Day shift for 23h rule
    var dayShiftForPillar = adjDayShift;
    if (!unknownTime && jasiRule === '23h' && adjHour === 23) dayShiftForPillar += 1;

    var effDate = new Date(Date.UTC(y, m - 1, d + dayShiftForPillar));
    var utcMs = Date.UTC(y, m - 1, d, hour, minute) - tzOffset * 3600000;

    var ypIdx = yearPillarIdx(utcMs, y);
    var mpIdx = monthPillarIdx(utcMs, y);
    var dpIdx = dayPillarIdx(effDate.getUTCFullYear(), effDate.getUTCMonth() + 1, effDate.getUTCDate());
    var dayStem = dpIdx % 10;

    var hpIdx = null;
    if (!unknownTime) {
      var hStemBase = dayStem;
      if (jasiRule === 'yajasi' && adjHour === 23) hStemBase = (dayStem + 1) % 10;
      hpIdx = hourPillarIdx(hStemBase, adjHour);
    }

    var pillars = {
      year: formatPillar(ypIdx, dayStem),
      month: formatPillar(mpIdx, dayStem),
      day: formatPillar(dpIdx, dayStem),
      hour: hpIdx != null ? formatPillar(hpIdx, dayStem) : null
    };
    pillars.day.stemGod = '일간';

    // Five Elements & Yin/Yang count (raw pillars only)
    var elCounts = [0, 0, 0, 0, 0];
    var yang = 0, yin = 0;
    ['year', 'month', 'day', 'hour'].forEach(function (k) {
      var pl = pillars[k];
      if (!pl) return;
      elCounts[STEM_EL[pl.stemIdx]]++;
      elCounts[BRANCH_EL[pl.branchIdx]]++;
      if (STEM_YY[pl.stemIdx]) yang++; else yin++;
      if (BRANCH_YY[pl.branchIdx]) yang++; else yin++;
    });

    // Relations (합/충/귀인)
    var stemsList = ['year','month','day','hour'].filter(function(k){ return !!pillars[k]; }).map(function(k){ return pillars[k].stemIdx; });
    var branchList = ['year','month','day','hour'].filter(function(k){ return !!pillars[k]; }).map(function(k){ return pillars[k].branchIdx; });
    var relations = [];
    STEM_COMBINE.forEach(function (pair) {
      if (stemsList.indexOf(pair[0]) >= 0 && stemsList.indexOf(pair[1]) >= 0) {
        relations.push('천간합: ' + STEMS[pair[0]] + STEMS[pair[1]] + '→' + pair[2]);
      }
    });
    BRANCH_SIX.forEach(function (pair) {
      if (branchList.indexOf(pair[0]) >= 0 && branchList.indexOf(pair[1]) >= 0) {
        relations.push('지지육합: ' + BRANCHES[pair[0]] + BRANCHES[pair[1]] + '→' + pair[2]);
      }
    });
    BRANCH_CLASH.forEach(function (pair) {
      if (branchList.indexOf(pair[0]) >= 0 && branchList.indexOf(pair[1]) >= 0) {
        relations.push('지지충: ' + BRANCHES[pair[0]] + BRANCHES[pair[1]]);
      }
    });
    var nobles = (NOBLE_MAP[dayStem] || []).filter(function (nb) { return branchList.indexOf(nb) >= 0; });
    nobles.forEach(function (nb) { relations.push('천을귀인: ' + BRANCHES[nb]); });

    // Daeun (10-year Great Luck, forward/reverse rule)
    var yearStemYang = STEM_YY[ypIdx % 10] === 1;
    var forward = (yearStemYang && gender === 'M') || (!yearStemYang && gender === 'F');
    var daysToJeol = findDaysToJeol(utcMs, forward);
    var startAge = Math.max(1, Math.round(daysToJeol / 3 * 10) / 10);
    var nowYear = new Date().getFullYear();
    var currentAge = Math.max(0, nowYear - y + 1);
    var daeun = [];
    for (var i = 1; i <= 10; i++) {
      var dIdx = ((mpIdx + (forward ? i : -i)) % 60 + 60) % 60;
      var ageFrom = Math.round(startAge) + (i - 1) * 10;
      var ageTo = ageFrom + 9;
      daeun.push({
        order: i,
        ageFrom: ageFrom,
        ageTo: ageTo,
        yearFrom: y + ageFrom - 1,
        pillar: formatPillar(dIdx, dayStem),
        isCurrent: currentAge >= ageFrom && currentAge <= ageTo
      });
    }

    // Annual / Month / Day Luck (today)
    var now = new Date();
    var nowUtc = now.getTime();
    var seun = formatPillar(yearPillarIdx(nowUtc, now.getFullYear()), dayStem);
    var wolun = formatPillar(monthPillarIdx(nowUtc, now.getFullYear()), dayStem);
    var ilun = formatPillar(dayPillarIdx(now.getFullYear(), now.getMonth() + 1, now.getDate()), dayStem);

    return {
      ok: true,
      meta: ENGINE_META,
      input: {
        name: input.name || '',
        year: y, month: m, day: d,
        hour: unknownTime ? null : hour,
        minute: unknownTime ? null : minute,
        unknownTime: unknownTime,
        gender: gender,
        city: city,
        lonCorrMin: lonCorrMin,
        adjTimeStr: unknownTime ? '미확인' : (String(adjHour).padStart(2,'0') + ':' + String(adjMin).padStart(2,'0')),
        useSolarTime: useSolarTime,
        jasiRule: jasiRule
      },
      solarLon: Number(solarLonDeg(utcMs).toFixed(2)),
      pillars: pillars,
      elements: ELEMENTS.map(function (el, i) {
        return { key: el.key, ko: el.ko, han: el.han, en: el.en, color: el.color, meaning: el.meaning, count: elCounts[i] };
      }),
      yinYang: { yang: yang, yin: yin },
      relations: relations,
      daeunMeta: { forward: forward, startAge: startAge, daysToJeol: Number(daysToJeol.toFixed(2)) },
      daeun: daeun,
      luckNow: { seun: seun, wolun: wolun, ilun: ilun }
    };
  }

  global.ManseryeokEngine = {
    META: ENGINE_META,
    CITIES: CITIES,
    ELEMENTS: ELEMENTS,
    STEMS: STEMS,
    BRANCHES: BRANCHES,
    calculate: calculate,
    lunarToSolar: lunarToSolar,
    solarToLunar: solarToLunar,
    getKoreaTzInfo: getKoreaTzInfo
  };
})(window);
