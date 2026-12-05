/* 리모델링 얼마? — 탱크옥션 물건 상세 화면에서 수리비 범위 보기 (개인 용도: 지금 보고 있는 화면 한 건만 읽음) */
(() => {
  const SITE = 'https://kingbear123.github.io/remodeling-how-much-web/';
  if (window.__rmqPanel) return; window.__rmqPanel = true;
  const R = window.RMQ;
  const man = v => Math.round(v / 10000).toLocaleString('ko-KR') + '만';
  const num = s => { const m = String(s || '').replace(/,/g, '').match(/-?\d+(\.\d+)?/); return m ? +m[0] : null; };

  /* ---------- 화면 읽기 ---------- */
  function cellAfter(re) { const th = [...document.querySelectorAll('th,td')].find(c => re.test(c.textContent.trim())); return th?.nextElementSibling?.textContent.replace(/\s+/g, ' ').trim() || ''; }
  function read() {
    const t = document.body.innerText, d = {};
    /* 화면 폭에 따라 글자 배치가 바뀌므로, 지도 틀 주소에 담긴 값(용도·면적·감정가·최저가·주소)을 먼저 씀 */
    let P = null; try { const f = [...document.querySelectorAll('iframe')].find(x => /environmentMap|catNm=/.test(x.src)); if (f) P = new URL(f.src).searchParams; } catch (e) {}
    const pv = k => (P && P.get(k)) || '';
    d.caseNo = (document.title.match(/(\d{4}타경\d+(\(\d+\))?)/) || [])[1] || (t.match(/\d{4}타경\d+/) || [])[0] || '';
    d.use = (pv('catNm') || (t.match(/\d+계\s*\([^)]*\)\s*\n([^\n]+)/) || [])[1] || cellAfter(/^물건용도$/) || '').replace(/\(.*$/, '').trim();
    d.addr = (pv('regnAdrs') || pv('sgdr') || (t.match(/\n([^\n]{6,120}?)\s+주소복사/) || [])[1] || '').trim();
    d.appraisal = num(pv('apslAmt')) || num((t.match(/감정가\s*([\d,]{5,})/) || [])[1]);
    d.minPrice = num(pv('minbAmt')) || num((t.match(/최저가\s*(?:\(\d+%\)\s*)?([\d,]{5,})/) || [])[1]);
    d.area = num(pv('bldgSqm')) || num((t.match(/건물면적\s*(?:전체\s*)?([\d.,]+)\s*㎡/) || [])[1]) || num(cellAfter(/^건물면적$/));
    d.share = /지분\s*[\d.]+\s*㎡/.test(t);
    d.areaNow = num((t.match(/현황\s*면적은\s*([\d.]+)\s*㎡/) || [])[1]);
    d.gfa = num(cellAfter(/^연면적$/));
    const ap = cellAfter(/^사용승인일자$/), y1 = (ap.match(/(19|20)\d{2}/) || [])[0], y2 = (t.match(/사용승인일\s*:\s*((19|20)\d{2})/) || [])[1], y3 = (t.match(/보존등기일\s*:\s*((19|20)\d{2})/) || [])[1];
    d.year = num(y1 || y2 || y3); d.yearFrom = y1 || y2 ? '사용승인일' : y3 ? '보존등기일' : '';
    const hh = cellAfter(/^가구\/세대\/호$/).split('/').map(num); d.hh = Math.max(1, ...(hh.filter(x => x != null)));
    const fl = cellAfter(/^층수/); const fm = fl.match(/(\d+)\s*층\s*\/\s*(\d+)\s*층/); d.floors = fm ? +fm[2] : null;
    const pos = t.match(/(\d+)층\s*중\s*(\d+)층/); d.floorPos = pos ? (+pos[2] === 1 ? '1층' : +pos[2] === +pos[1] ? '탑층' : '중간층') : '중간층';
    const st = (t.match(/(철골철근콘크리트|철근콘크리트|콘크리트|연와조|벽돌|조적|블록|시멘트|일반목구조|목구조|목조|경량철골|철골)[^\t\n]{0,24}/) || [])[0] || '';
    d.structTxt = st;
    d.struct = /철근|콘크리트/.test(st) ? '철근콘크리트' : /연와|벽돌|조적|블록|시멘트/.test(st) ? '조적(벽돌)' : /목/.test(st) ? '목조' : /경량|철골/.test(st) ? '경량철골' : '';
    d.roofT = /스레이트|슬레이트/.test(st) ? '슬레이트' : /슬래브|슬라브/.test(st) ? '슬래브' : /기와/.test(st) ? '기와' : /판넬|강판|칼라/.test(st) ? '강판' : /슁글|싱글/.test(st) ? '슁글' : '';
    d.kind = /아파트/.test(d.use) ? '아파트' : /다세대|연립|도시형|오피스텔/.test(d.use) ? '빌라·다세대' : /단독|다가구|주택/.test(d.use) ? '단독·다가구' : '';
    d.rural = /(군|읍|면)\s/.test(d.addr) || /\d리\s|리\s\d/.test(d.addr);
    d.photos = [...document.images].filter(i => /\/FILE\/CA\//.test(i.src)).length;
    return d;
  }
  function toQuick(d, o) {
    const H = d.kind === '단독·다가구', hh = H ? (o.hh ?? d.hh ?? 1) : 1;
    const area = o.area ?? (H ? (d.areaNow && d.areaNow > (d.area || 0) ? d.areaNow : (d.area || d.gfa)) : d.area) ?? 0;
    const per = area / hh, rooms = (per < 40 ? 1 : per < 66 ? 2 : per < 100 ? 3 : 4) * hh, baths = (per < 66 ? 1 : 2) * hh;
    return { kind: o.kind ?? d.kind ?? '단독·다가구', area, year: o.year ?? d.year ?? 1990, rooms, baths, hh, floors: d.floors || 1, floor: d.floorPos, ext: '모름',
      heat: o.heat ?? (H && d.rural ? '기름' : '개별 가스'), struct: o.struct ?? (d.struct || '조적(벽돌)'), roofT: o.roofT ?? (d.roofT || '슬래브'), extF: '페인트', cond: {}, notes: [],
      memo: [d.caseNo, d.addr].filter(Boolean).join(' · ') };
  }

  /* ---------- 패널 ---------- */
  /* 사이트 CSS·스크립트에 덜 휘둘리도록 전용 태그 + 강제 스타일, 지워지면 다시 붙임 */
  const host = document.createElement('rmq-panel');
  host.style.cssText = 'all:initial!important;display:block!important;position:fixed!important;right:16px!important;bottom:16px!important;z-index:2147483647!important;visibility:visible!important;opacity:1!important';
  const root = host.attachShadow({ mode: 'open' });
  const attach = () => { const par = document.body || document.documentElement; if (host.parentNode !== par) par.appendChild(host); };
  attach(); new MutationObserver(attach).observe(document.documentElement, { childList: true, subtree: true });
  root.innerHTML = `<style>
  :host{all:initial}*{box-sizing:border-box;font-family:"Malgun Gothic","Noto Sans KR",sans-serif}
  .p{width:340px;max-height:80vh;overflow:auto;background:#fff;color:#1b2a33;border:1px solid #d9dee2;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.22);font-size:13px}
  .h{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#1b2a33;color:#fff;border-radius:14px 14px 0 0;position:sticky;top:0}.h b{font-size:15px;flex:1}
  .h button{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:8px;padding:2px 8px;cursor:pointer;font-size:12px}
  .b{padding:10px 12px}.mut{color:#5d6d77;font-size:12px}.warn{color:#b4561f;font-size:12px;margin:6px 0}
  .g{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}label{font-size:11px;color:#5d6d77;display:block}
  input,select{width:100%;font-size:13px;padding:5px 6px;border:1px solid #d9dee2;border-radius:7px;color:#1b2a33;background:#fff}
  .row{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:7px 0;border-bottom:1px solid #eef1f3}.row b{font-size:17px;white-space:nowrap}
  .row.on{background:#fbf5ee;margin:0 -12px;padding:7px 12px}.row .nm{font-weight:700}.self{color:#2f7d4f;font-size:11px}
  a.go{display:block;text-align:center;margin-top:10px;padding:9px;border-radius:10px;background:#9a6534;color:#fff;text-decoration:none;font-weight:700}
  .plan{margin-top:10px;padding:8px 10px;border:1px solid #e3d6c7;border-radius:10px;background:#fbf8f4}.plan b{font-size:13px}
  .pb{display:block;width:100%;margin-top:6px;padding:7px;border:1px solid #9a6534;border-radius:8px;background:#fff;color:#9a6534;font-weight:700;font-size:12px;text-align:center;cursor:pointer}
  .min{display:none}.p.c .b{display:none}.p.c{width:220px}
  </style><div class="p" id="p"><div class="h"><b>리모델링 얼마?</b><button id="c">접기</button></div><div class="b" id="b"></div></div>`;
  const $ = s => root.querySelector(s); const O = {};
  $('#c').onclick = () => { $('#p').classList.toggle('c'); $('#c').textContent = $('#p').classList.contains('c') ? '펼치기' : '접기'; };
  function render() {
    const d = read();
    if (!d.kind) { $('#b').innerHTML = `<p class="mut">주거용 물건이 아니거나 화면 정보를 아직 읽지 못했습니다. (용도: ${esc(d.use || '없음')})</p>`; return; }
    const q = toQuick(d, O), { out } = R.qCalc({ quick: q, mg: 12, ct: 5 }), H = q.kind === '단독·다가구';
    const miss = []; if (!d.year && O.year == null) miss.push('준공 연도'); if (!q.area) miss.push('면적');
    const opt = (k, arr) => `<select data-k="${k}">${arr.map(v => `<option ${q[k] === v ? 'selected' : ''}>${v}</option>`).join('')}</select>`;
    $('#b').innerHTML = `<div class="mut">${esc(d.caseNo)} · ${esc(d.use)}<br>${esc(d.addr)}</div>
      ${miss.length ? `<div class="warn">화면에서 ${miss.join('·')}을(를) 찾지 못했습니다. 아래에 넣어 주세요.</div>` : ''}
      <div class="g"><div><label>유형</label>${opt('kind', ['단독·다가구', '빌라·다세대', '아파트'])}</div>
      <div><label>면적 ㎡${d.areaNow && H ? ' (현황 ' + d.areaNow + ')' : ''}</label><input data-k="area" inputmode="decimal" value="${q.area || ''}"></div>
      <div><label>준공 연도${d.yearFrom ? ' (' + d.yearFrom + ')' : ''}</label><input data-k="year" inputmode="numeric" value="${q.year}"></div>
      <div><label>난방${d.rural && H && O.heat == null ? ' (추정)' : ''}</label>${opt('heat', ['개별 가스', '기름', '지역·중앙'])}</div>
      ${H ? `<div><label>세대수</label><input data-k="hh" inputmode="numeric" value="${q.hh}"></div><div><label>구조${d.structTxt ? '' : ' (추정)'}</label>${opt('struct', ['조적(벽돌)', '철근콘크리트', '목조', '경량철골'])}</div>
      <div><label>지붕${d.roofT ? '' : ' (추정)'}</label>${opt('roofT', ['슬래브', '기와', '강판', '슁글', '슬레이트'])}</div>` : ''}</div>
      ${['min', 'cheap', 'std', 'full'].map(k => { const o = out[k], t = o.T.tot, [a, b] = R.QBAND[k], sv = t - o.selfTot;
        return `<div class="row${k === 'cheap' ? ' on' : ''}"><div><span class="nm">${R.QSC[k][0]}</span> <span class="mut">${man(t * a)}~${man(t * b)}</span>${sv > 5e4 ? `<div class="self">셀프 시 약 ${man(o.selfTot)}</div>` : ''}</div><b>${man(t)} 원</b></div>`; }).join('')}
      ${d.minPrice || d.appraisal ? `<div class="mut" style="margin-top:6px">${d.minPrice ? '최저가 ' + man(d.minPrice) : '감정가 ' + man(d.appraisal)} 대비 가성비 수리비 ${Math.round(out.cheap.T.tot / (d.minPrice || d.appraisal) * 100)}%</div>` : ''}
      ${d.share ? '<div class="warn">지분 매각 물건: 수리비는 건물 전체 면적 기준입니다.</div>' : ''}
      ${H && q.roofT === '슬레이트' ? '<div class="warn">슬레이트(석면) 지붕: 철거는 전문업체·신고 필요, 지자체 지원 사업 확인</div>' : ''}
      <a class="go" id="go" href="#" target="_blank" rel="noopener">자세히 보기 (항목·상태·견적서) →</a>
      <div class="plan"><b>도면으로 정밀 견적</b><div class="mut">도면을 넣으면 방·욕실·거실·주방·발코니를 자동으로 찾아 면적까지 계산합니다.</div>
      ${planImgs().length ? `<button class="pb" id="pg">이 물건의 개황도(내부 구조도) ${planImgs().length > 1 ? planImgs().length + '장 ' : ''}쓰기</button>` : '<div class="mut">이 물건에는 개황도 그림이 없습니다.</div>'}
      <label class="pb">도면 이미지 파일 넣기 (여러 장 가능)<input type="file" id="pf" accept="image/*" multiple hidden></label></div>
      <div class="mut" style="margin-top:6px">개략 범위입니다. 내부를 볼 수 없으니 사진·현장으로 확인하세요.</div>`;
    root.querySelectorAll('[data-k]').forEach(el => el.addEventListener('change', () => { const k = el.dataset.k, v = el.value; O[k] = ['area', 'year', 'hh'].includes(k) ? num(v) : v; render(); }));
    const payload = { name: [d.caseNo, d.use].filter(Boolean).join(' ') || '경매 물건', addr: d.addr, quick: q, notes: [d.structTxt && '구조: ' + d.structTxt, d.minPrice && '최저가 ' + d.minPrice.toLocaleString() + '원', d.appraisal && '감정가 ' + d.appraisal.toLocaleString() + '원'].filter(Boolean) };
    const enc = btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    $('#go').href = SITE + '#import=' + enc;
    /* 도면 이미지를 웹 사이트 도면 탭으로 보냄: 사이트를 열고, 준비 신호가 오면 그림을 건넴 */
    const send = (blobs, names) => { const w = window.open(SITE + '#importimg=' + enc, '_blank'); if (!w) { alert('팝업이 막혔습니다. 탱크옥션 팝업 허용 후 다시 눌러 주세요.'); return; }
      const on = ev => { if (ev.origin !== new URL(SITE).origin || ev.data?.type !== 'rmq-ready') return; window.removeEventListener('message', on); w.postMessage({ type: 'rmq-image', blobs, names }, new URL(SITE).origin); };
      window.addEventListener('message', on); setTimeout(() => window.removeEventListener('message', on), 60000); };
    const pg = $('#pg'); if (pg) pg.onclick = async () => { pg.textContent = '개황도 가져오는 중…'; try { const us = planImgs(), bl = [];
        for (const u of us) { let r = await fetch(u, { credentials: 'include' }); if (!r.ok) r = await fetch(u.replace(/\/([A-Z]{2}-\d)/, '/T_$1'), { credentials: 'include' }); if (r.ok) bl.push(await r.blob()); }
        if (!bl.length) throw 0; send(bl, bl.map((_, i) => (d.caseNo || '물건') + '_개황도' + (bl.length > 1 ? i + 1 : '') + '.jpg')); pg.textContent = `개황도 ${bl.length}장을 보냈습니다 — 새 창에서 방을 찾는 중`; } catch (e) { pg.textContent = '개황도를 가져오지 못했습니다'; } };
    const pf = $('#pf'); if (pf) pf.onchange = () => { const fs = [...pf.files]; if (fs.length) send(fs, fs.map(f => f.name)); pf.value = ''; };
  }
  /* 개황도·내부 구조도 그림 (큰 원본 주소) */
  function planImgs() { return [...document.images].filter(i => /\/FILE\/CA\//.test(i.src) && /개황도|구조도|평면|도면/.test((i.alt || '') + (i.closest('li,div')?.innerText || '').slice(0, 40))).map(i => i.src.replace('/T_', '/')).filter((v, i, a) => a.indexOf(v) === i); }
  function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  /* 상세 정보는 화면이 열린 뒤 불러오므로, 내용이 생길 때까지 기다렸다가 그림 */
  const safe = () => { try { if (!R) throw new Error('계산 모듈(engine.js)을 불러오지 못했습니다'); render(); } catch (e) { $('#b').innerHTML = `<p class="warn">패널 오류: ${esc(e && e.message || e)}</p><p class="mut">이 문구를 캡처해 알려주세요.</p>`; } };
  $('#b').innerHTML = '<p class="mut">물건 정보를 읽는 중…</p>';
  let n = 0; const tick = () => { const ok = /건물면적|사용승인/.test(document.body ? document.body.innerText : ''); if (ok || n++ > 40) safe(); else setTimeout(tick, 500); }; tick();
  let last = 0; new MutationObserver(() => { clearTimeout(window.__rmqT); window.__rmqT = setTimeout(() => { if (!root.activeElement && Date.now() - last > 3000) { last = Date.now(); safe(); } }, 1500); }).observe(document.body || document.documentElement, { childList: true, subtree: false });
})();
