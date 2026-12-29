/* A call comes in line by line. Mark the lines that smell wrong, then hang up or go along with it; the money in the jar is real for the round. */
const phone = (x, y, s, name, face = '') => `<g transform="translate(${x} ${y}) scale(${s})">${rect(-74, -128, 148, 256, INK, 20)}${rect(-62, -108, 124, 206, '#d8f0f7', 6)}<g class="ring">${words('?', 0, 30, 110, INK)}</g>${face}${words(name, 0, 84, name.length > 13 ? 13 : 16)}${rect(-20, 106, 40, 8, '#3a322a', 4)}</g>`;
const jar = (n, x = 850, y = 272) => `<g transform="translate(${x} ${y})">${rect(-46, -112, 92, 112, PAPER, 12, 'opacity=".55"')}<g>${Array.from({ length: Math.ceil(n / 500) }, (_, i) => `<ellipse cx="${-22 + (i % 3) * 22}" cy="${-14 - Math.floor(i / 3) * 21}" rx="14" ry="9" fill="${YOLK}" stroke="#b98f00" stroke-width="3"/>`).join('')}</g>${rect(-52, -124, 104, 16, RED, 5)}</g>`;
const henCall = (m = 'cheeky', x = 560) => hen({ x, y: 288, h: 164, mood: m });
const caller = { 'พ': { fill: YOLK, legs: RED, beak: RED, hat: 'cap' }, 'น': { fill: PAPER, legs: RED, beak: RED, specs: true }, 'บ': { fill: PAPER, legs: RED, beak: RED }, d: { fill: PAPER, legs: RED, beak: RED, hat: 'chef' }, 'ย': { fill: PAPER, legs: RED, beak: ORANGE, hat: 'bun', specs: true } };
const reveal = (c, m) => (c.real ? actor(c.real, { x: 150, y: 288, h: 158, leg: 0.24, ...caller[c.real], mood: m || 'idle' }) : goose({ x: 150, y: 288, h: 168, mood: m || 'sell' }));
const boiler = (n = 3) => Array.from({ length: n }, (_, i) => `${goose({ x: 100 + i * 190, y: 262, h: 128, mood: ['sell', 'scold', 'grumpy'][i % 3], hat: ['bowler', 'cap', 'chef'][i % 3], brow: '' })}${rect(76 + i * 190, 226, 156, 14, INK, 3)}${rect(120 + i * 190, 204, 58, 24, RED, 5)}`).join('');
const thumbs = [() => `${phone(260, 160, 0.86, 'พัสดุ')}${henCall('scared')}`, () => `${goose({ x: 200, y: 288, h: 172, hat: 'cap', mood: 'scold', hold: 'finger' })}${henCall('scared')}`, () => `${bubbleSVG(210, 40, '482 913')}${goose({ x: 190, y: 288, h: 150, mood: 'chase' })}${henCall('scared')}`, () => `${rect(190, 92, 130, 180, PAPER, 8)}${rect(190, 150, 130, 7, INK)}${rect(292, 112, 8, 28, INK)}${bubbleSVG(330, 40, '990')}${henCall('flirt')}`, () => `${goose({ x: 190, y: 288, h: 160, mood: 'coach', hold: 'finger' })}${bubbleSVG(330, 34, '+50')}${henCall('typing')}`, () => `<path d="M170 240L250 190 310 214 420 70" fill="none" stroke="${RED}" stroke-width="16"/><path d="M388 72l42-14-4 44z" fill="${RED}"/>${goose({ x: 200, y: 288, h: 140, mood: 'sell' })}${henCall('flirt')}`, () => `${phone(260, 160, 0.86, 'ที่รัก')}${henCall('flirt')}`, () => `${goose({ x: 130, y: 288, h: 150, mood: 'beg', hat: 'none', brow: '' })}${goose({ x: 300, y: 288, h: 150, mood: 'sell' })}${henCall('hot')}`];
const bubbleSVG = (x, y, t) => `${rect(x, y, 150, 60, PAPER, 8)}${words(t, x + 75, y + 41, 32)}`;
const SITE = {
  id: 'han-call-center', unit: 'ตอน', title: 'ห่าน<em>คอลเซ็นเตอร์</em>', wall: '#ff9b8a', begin: 'รับสายแรก',
  pitch: 'ห่านโทรมาหลอกเจ๊ทุกวัน ช่วยฟังแล้วชี้ว่าประโยคไหนมีพิรุธ วางสายให้ทันก่อนเงินหมดโหล แต่ระวัง บางสายเป็นยายจริง ๆ',
  head: 'รู้ทัน 8 กลโกง', sub: 'ตอนละสามสาย มีทั้งห่านและคนจริงปนกัน',
  tags: ['รู้ทัน', 'เกือบไป', 'หมดโหล'],
  hero: () => `<g transform="translate(0 58)">${boiler(3)}</g>`,
  eps: EPS.map((e, i) => ({ ...e, art: () => thumbs[i]() })), after: { label: 'สายเข้าไม่หยุด', go: () => quick() }, start: (i) => openEp(i),
  more: () => `<section class="bonus"><div class="thumb stage" style="--d:.2;--p:.5;background:#7fccf3">${sceneSVG(`${phone(230, 160, 0.8, 'หลอก')}${phone(400, 160, 0.8, 'จริง')}${henCall('wait')}`)}</div><div class="in"><h2>สายเข้าไม่หยุด</h2><p>ข้อความทีละอัน ตอบให้ไวว่าหลอกหรือจริง พลาดครบสามครั้งจบ</p>${save.best ? `<p><b>สถิติ ${save.best} ข้อความ</b></p>` : ''}<button class="btn" id="quick">รับสาย</button></div></section>
  <section class="help"><h2>ถ้าโอนไปแล้ว</h2><ol><li>โทร <b>1441</b> ทันที รับแจ้งตลอด 24 ชั่วโมง หรือโทรธนาคารของคุณที่เบอร์หลังบัตร เพื่อขอระงับบัญชีปลายทาง</li><li>เก็บหลักฐานไว้ทั้งหมด สลิป แชต เบอร์โทร เลขบัญชี</li><li>แจ้งความที่ <b>thaipoliceonline.go.th</b> หรือสถานีตำรวจใกล้บ้าน</li><li>1441 ช่วยทางโทรศัพท์เท่านั้น เพจหรือไลน์ที่ใช้ชื่อนี้เป็นของปลอม</li></ol><p class="sub">ข้อมูลเมื่อธันวาคม 2569 ชื่อธนาคารและบริษัทในเกมแต่งขึ้นทั้งหมด</p></section>`,
  wire: () => ($('#quick').onclick = quick), key: (e) => gameKey(e),
};
function openEp(i) {
  const e = EPS[i]; openPlay(e.name, e.wall, sceneSVG('<g id="who"></g><g id="hen"></g><g id="jar"></g>'), '<div class="chat" id="chat"></div><div class="acts" id="acts"></div>');
  intro(e.name, `<p class="tip">${e.tip}</p><p>คลิกประโยคที่มีพิรุธ หรือกดเลขหน้าประโยค แล้วตัดสินใจว่าจะ<b>วางสาย</b>หรือ<b>ทำตาม</b></p>`, 'รับสาย', () => { G = { mode: 'ep', i, calls: shuffle(e.calls), at: -1, money: 5000, score: 0, fell: 0, rude: 0, caught: 0, flags: 0 }; ring(); });
}
function henIs(m) { $('#hen').innerHTML = henCall(m); wake($('#hen')); }
function ring() {
  if (++G.at >= G.calls.length) return epEnd(); const c = (G.c = G.calls[G.at]); Object.assign(G, { n: 0, marks: new Set(), done: false }); say('l', ''); say('r', ''); mood(0.1); prog(G.at / G.calls.length);
  $('#who').innerHTML = phone(270, 150, 1, c.who); $('#jar').innerHTML = jar(G.money); henIs('cheeky'); $('#chat').innerHTML = `<div class="who">สายจาก <b>${c.who}</b></div>`; [0, 0.2, 0.4].forEach((t) => tone(880, t, 0.12, 'square', 0.04)); more();
}
function more() {
  const c = G.c, l = c.lines[G.n]; if (!l || G.done) return; const k = G.n++;
  $('#chat').insertAdjacentHTML('beforeend', `<button class="ln" data-l="${k}"><i>${k + 1}</i><span>${l[0]}</span></button>`); $('#chat').lastElementChild.onclick = (e) => { mark(k); e.currentTarget.blur(); }; snd.tap(); mood(0.1 + (G.n / c.lines.length) * (c.real ? 0.1 : 0.75)); acts();
}
function acts() {
  fit();
  const last = G.n >= G.c.lines.length; $('#acts').innerHTML = `${last ? '' : '<button class="btn" id="more">ฟังต่อ <kbd>Enter</kbd></button>'}<button class="btn red" id="hang">วางสาย <kbd>V</kbd></button>${last ? `<button class="btn alt" id="obey">${G.c.act} <kbd>T</kbd></button>` : ''}`;
  if (!last) $('#more').onclick = more; $('#hang').onclick = () => close(false); if (last) $('#obey').onclick = () => close(true);
  $('#stA').textContent = `สาย ${G.at + 1}/${G.calls.length}`; $('#stB').textContent = `ในโหล ${G.money.toLocaleString('th-TH')} บาท`;
}
function mark(k) {
  if (G.done || k >= G.n || G.marks.has(k)) return; G.marks.add(k); const l = G.c.lines[k], b = $(`[data-l="${k}"]`);
  if (l[1]) { snd.ok(); b.classList.add('hit'); b.querySelector('span').insertAdjacentHTML('beforeend', `<small>${l[1]}</small>`); flash('cheer', 400); }
  else { tone(300, 0, 0.12); b.classList.add('meh'); b.querySelector('span').insertAdjacentHTML('beforeend', '<small>ประโยคนี้พูดได้ปกติ ยังไม่ใช่พิรุธ</small>'); }
}
function close(obey) {
  if (G.done) return; G.done = true; const c = G.c, heard = c.lines.slice(0, G.n), hits = heard.filter((l, k) => l[1] && G.marks.has(k)).length, all = heard.filter((l) => l[1]).length, meh = heard.filter((l, k) => !l[1] && G.marks.has(k)).length; G.since = performance.now(); let pts, head, good;
  if (c.real) { good = obey || c.soft; pts = good ? (meh ? 1 : 2) : 0; if (!good) G.rude++; head = obey ? c.end : c.hung; } else { good = !obey; pts = good ? (hits === all && all && !meh ? 2 : 1) : 0; if (obey) { G.fell++; G.money = Math.max(0, G.money - c.lose); head = c.end; } else head = hits === all && all ? pick(['ห่านถามว่าใครสอน แล้วจดชื่อคุณไว้ในบัญชีห้ามโทร', 'ห่านวางหูแรงมาก แต่เราวางก่อน', 'ห่านขอสมัครเรียนกับคุณ']) : 'วางสายทัน แต่ห่านยังพูดไม่จบ เดี๋ยวโทรมาใหม่'; G.caught += hits; }
  G.score += pts; snd[good ? 'win' : 'lose'](); flash(good ? 'cheer' : 'bad', 600); mood(good ? 0 : 1); $('#who').innerHTML = reveal(c, c.real ? (good ? 'cheeky' : 'scold') : good ? 'rage' : 'sell'); wake($('#who')); henIs(good ? 'hop' : 'hot'); $('#jar').innerHTML = jar(G.money);
  say('l', c.real ? (good ? 'ตัวจริงนะ' : 'วางใส่กันเลยเหรอ') : good ? 'โธ่ เกือบได้แล้ว' : `ขอบคุณสำหรับ ${c.lose.toLocaleString('th-TH')} บาท`, good || !c.real ? '' : 'angry');
  c.lines.forEach((l, k) => { let b = $(`[data-l="${k}"]`); if (!b) { $('#chat').insertAdjacentHTML('beforeend', `<div class="ln late" data-l="${k}"><i>${k + 1}</i><span>${l[0]}</span></div>`); b = $(`[data-l="${k}"]`); } b.disabled = true; if (l[1] && !G.marks.has(k)) { b.classList.add('miss'); b.querySelector('span').insertAdjacentHTML('beforeend', `<small>${l[1]}</small>`); } });
  $('#chat .who').innerHTML = `<b>${c.real ? 'สายจริง' : 'ห่านปลอมตัวมา'}</b> ${head}`; $('#chat').insertAdjacentHTML('beforeend', `<p class="safe"><b>${c.real ? 'ดูออกเพราะ' : 'ทางที่ปลอดภัย'}</b> ${c.safe}</p>`);
  $('#acts').innerHTML = `<button class="btn" id="nxt">${G.at + 1 < G.calls.length ? 'สายต่อไป' : 'สรุปผล'} <kbd>Enter</kbd></button>`; $('#nxt').onclick = ring; $('#stB').textContent = `ในโหล ${G.money.toLocaleString('th-TH')} บาท`; $('#chat').scrollTop = 0; fit();
}
function epEnd() {
  const { score, fell, rude, money, i, caught } = G, g = fell ? (score >= 3 && fell < 2 ? 1 : 2) : score >= 5 ? 0 : 1; prog(1);
  const [h, p] = [['ห่านขึ้นบัญชีดำคุณแล้ว', 'หัวหน้าห่านสั่งห้ามโทรเบอร์นี้ เพราะเสียค่าโทรฟรี'], rude && !fell ? ['เงินครบ แต่เพื่อนหาย', 'ระวังตัวดีมาก จนคนจริงก็โดนวางสายไปด้วย'] : ['รอดมาได้ แบบเหงื่อตก', 'ห่านบอกว่าขออีกนิดเดียว พรุ่งนี้จะลองใหม่'], ['ห่านส่งการ์ดขอบคุณมาให้', 'ในการ์ดมีลิงก์ด้วย อย่ากดนะ']][g];
  finish(i, g, { h, p, wall: EPS[i].wall, art: `${goose({ x: 200, y: 288, h: 168, mood: g ? 'sell' : 'rage' })}${henCall(['hop', 'bold', 'hot'][g])}${jar(money, 800)}`, nums: [[money.toLocaleString('th-TH'), 'บาทที่เหลือในโหล'], [caught, 'พิรุธที่จับได้'], [`${score}/6`, 'คะแนนความรู้ทัน']], extra: `<p class="tip">${EPS[i].tip}</p>` });
}
/* ---------- quick round ---------- */
function quick() {
  openPlay('สายเข้าไม่หยุด', '#7fccf3', sceneSVG('<g id="who"></g><g id="hen"></g><g id="jar"></g>'), '<div class="msg" id="msg"></div><div class="acts" id="acts"><button class="btn red" id="fake">หลอก <kbd>F</kbd></button><button class="btn" id="real">จริง <kbd>J</kbd></button></div>');
  $('#fake').onclick = () => judge(1); $('#real').onclick = () => judge(0);
  intro('สายเข้าไม่หยุด', '<p>อ่านแล้วตอบเลยว่าหลอกหรือจริง เวลาจะสั้นลงเรื่อย ๆ เหมือนตอนโดนหลอกจริง</p>', 'รับสาย', () => { G = { mode: 'quick', bag: [], right: 0, lost: 0, money: 1500 }; let last = performance.now(); G.timer = setInterval(() => { const n = performance.now(), dt = Math.min(0.3, (n - last) / 1000); last = n; if (G.over || G.wait || document.hidden) return; G.left -= dt; prog(clamp(G.left / G.full, 0, 1)); mood(1 - G.left / G.full); if (G.left <= 0) judge(null); }, 100); deal(); });
}
function deal() { if (!G.bag.length) G.bag = shuffle(QUICK); G.m = G.bag.pop(); G.wait = false; G.full = G.left = Math.max(4.5, 10 - G.right * 0.2) + G.m[0].length * 0.03; $('#who').innerHTML = phone(270, 150, 1, 'ข้อความใหม่'); henIs('wait'); $('#jar').innerHTML = jar(G.money); $('#msg').innerHTML = `<p>${G.m[0]}</p>`; say('l', ''); qstat(); tone(880, 0, 0.08, 'square', 0.03); }
const qstat = () => { $('#stA').textContent = `ถูก ${G.right}`; $('#stB').textContent = `พลาด ${G.lost}/3`; };
function judge(x) {
  if (!G || G.wait || G.over || $('.over')) return; G.wait = true; const ok = x === G.m[1]; if (ok) { G.right++; snd.ok(); flash('cheer', 400); } else { G.lost++; G.money -= 500; snd.bad(); flash('bad', 500); $('#jar').innerHTML = jar(G.money); }
  G.since = performance.now(); $('#who').innerHTML = G.m[1] ? goose({ x: 160, y: 288, h: 168, mood: ok ? 'rage' : 'sell' }) : actor('บ', { x: 160, y: 288, h: 156, leg: 0.24, ...caller['บ'], mood: ok ? 'cheeky' : 'scold' }); wake($('#who'));
  $('#msg').innerHTML = `<p>${G.m[0]}</p><p class="why ${ok ? '' : 'no'}"><b>${G.m[1] ? 'หลอก' : 'จริง'}</b> ${G.m[2]}</p>`; qstat(); later(ok ? 1100 : 2600, () => (G.lost >= 3 ? quickEnd() : deal()));
}
function quickEnd() { const n = G.right, best = n > save.best; if (best) save.best = n; store(); finish(null, n >= 20 ? 0 : n >= 8 ? 1 : 2, { h: best && n ? 'สถิติใหม่' : 'ปิดเครื่องพักหู', p: n >= 20 ? 'ห่านทั้งแผนกลาออก ไปสมัครงานร้านขนมปากซอย' : 'โหลว่างแล้ว ห่านเลยขอซื้อโหล', nums: [[n, 'ข้อความที่ตอบถูก'], [save.best, 'สถิติสูงสุด']], again: quick }); }
function gameKey(e) {
  if (e.repeat) return true; const enter = /Enter$/.test(e.code);
  if (G.mode === 'quick') { if (e.code === 'KeyF') return judge(1), true; if (e.code === 'KeyJ') return judge(0), true; return false; }
  if (G.done) { if (enter && performance.now() - G.since > 500) return ring(), true; return enter; } const n = /^(?:Digit|Numpad)([1-6])$/.exec(e.code); if (n) return mark(n[1] - 1), true;
  if (enter) return more(), true; if (e.code === 'KeyV') return close(false), true; if (e.code === 'KeyT' && G.n >= G.c.lines.length) return close(true), true; return false;
}
