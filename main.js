(() => {
  /* Tempo: set a real business slug to use the live Tempo pop-up. Left empty, a built-in stand-in
     that looks and behaves like the Tempo booking pop-up runs, so the demo works with no setup. */
  const TEMPO = { slug: '', origin: 'https://tempo.sulosystems.com' };

  const SERVICES = [
    { group: 'Hair', items: [
      { id: 'womens', name: "Women's cut", price: 55, mins: 45, note: 'Wash, cut and blow-dry' },
      { id: 'mens', name: "Men's cut", price: 30, mins: 30, note: 'Clipper or scissor, tidy neckline' },
      { id: 'kids', name: 'Kids cut (under 12)', price: 22, mins: 30, note: 'Patient with the wiggly ones' },
      { id: 'beard', name: 'Beard trim', price: 15, mins: 15, note: 'Shape, line-up, hot towel' },
      { id: 'blowdry', name: 'Wash & blow-dry', price: 40, mins: 40, note: 'Smooth, curls or waves' },
    ]},
    { group: 'Colour', items: [
      { id: 'root', name: 'Root touch-up', price: 75, mins: 75, note: 'Colour and a quick finish' },
      { id: 'full', name: 'Full colour', price: 110, mins: 105, note: 'Cut not included' },
      { id: 'highlights', name: 'Highlights', price: 140, mins: 120, note: 'Partial or full, toner included' },
    ]},
    { group: 'Makeup', items: [
      { id: 'everyday', name: 'Everyday makeup', price: 60, mins: 45, note: 'Natural, polished and quick' },
      { id: 'event', name: 'Event makeup', price: 85, mins: 60, note: 'Grad, party or photos, with lashes' },
      { id: 'brows', name: 'Brow shape & tint', price: 35, mins: 30, note: 'Wax, tint and tidy' },
    ]},
    { group: 'Waxing', items: [
      { id: 'lip', name: 'Lip or chin', price: 15, mins: 15, note: 'Quick and gentle' },
      { id: 'underarm', name: 'Underarms', price: 22, mins: 20, note: 'In and out' },
      { id: 'legs', name: 'Full legs', price: 65, mins: 45, note: 'Soft wax, aftercare included' },
      { id: 'bikini', name: 'Bikini line', price: 40, mins: 30, note: 'Private room, discreet service' },
    ]},
  ];
  const STAFF = [
    { id: 'any', name: 'First available', role: 'We will match you with the next free person' },
    { id: 'marisol', name: 'Marisol', role: 'Owner · cuts & colour' },
    { id: 'dev', name: 'Dev', role: 'Barbering · fades & beards' },
    { id: 'chloe', name: 'Chloe', role: 'Makeup & brows' },
    { id: 'ana', name: 'Ana', role: 'Waxing & skin' },
  ];
  const byId = (id) => SERVICES.flatMap((g) => g.items).find((s) => s.id === id);
  const money = (n) => '$' + n;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---- Service tabs and cards ---- */
  const tabs = document.getElementById('tabs');
  const cards = document.getElementById('cards');
  let activeGroup = SERVICES[0].group;
  const drawCards = () => {
    tabs.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.group === activeGroup)));
    const g = SERVICES.find((x) => x.group === activeGroup);
    cards.innerHTML = g.items.map((s) => `
      <button class="card" type="button" data-tempo-open data-tempo-service="${s.id}">
        <span class="card__top"><span class="card__name">${esc(s.name)}</span><span class="card__price">${money(s.price)}</span></span>
        <span class="card__note">${esc(s.note)}</span>
        <span class="card__foot"><span>${s.mins} min</span><span class="card__go">Book →</span></span>
      </button>`).join('');
  };
  tabs.innerHTML = SERVICES.map((g) => `<button class="tab" type="button" role="tab" data-group="${g.group}">${g.group}</button>`).join('');
  tabs.addEventListener('click', (e) => { const t = e.target.closest('.tab'); if (t) { activeGroup = t.dataset.group; drawCards(); } });
  drawCards();

  /* ---- Hours ---- */
  const HOURS_TXT = [['Mon', 'Closed'], ['Tue – Fri', '9 am – 7 pm'], ['Sat', '9 am – 6 pm'], ['Sun', '10 am – 4 pm']];
  const dow = new Date().getDay();
  const todayIdx = dow === 1 ? 0 : dow === 0 ? 3 : dow === 6 ? 2 : 1;
  document.getElementById('hours').innerHTML = HOURS_TXT.map(([d, t], i) => `<dt class="${i === todayIdx ? 'today' : ''}">${d}</dt><dd class="${i === todayIdx ? 'today' : ''}">${t}</dd>`).join('');
  const closeEl = document.getElementById('close-time');
  if (closeEl) closeEl.textContent = dow === 6 ? '6 pm' : dow === 0 ? '4 pm' : '7 pm';
  if (dow === 1) document.querySelector('.bar').innerHTML = 'Closed today · Back tomorrow at 9 am · <a href="tel:+15550143300">(555) 014 3300</a>';

  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.section__head, .cards, .tabs, .bento, .split__photo, .split__copy, .review, .visit__card, .strip div');
  revealEls.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    revealEls.forEach((el) => io.observe(el));
  } else revealEls.forEach((el) => el.classList.add('in'));

  /* ---- Real Tempo embed ---- */
  if (TEMPO.slug) {
    const s = document.createElement('script');
    s.src = `${TEMPO.origin}/embed.js`; s.async = true; s.setAttribute('data-slug', TEMPO.slug); s.setAttribute('data-theme', 'light');
    document.head.appendChild(s);
    addEventListener('tempo:booked', () => toast('New booking', 'A client just booked online'));
    return;
  }

  const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const HOURS = { 0: [10, 16], 1: null, 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [9, 19] };
  const dateKey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const hash = (str) => { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };
  const fmtTime = (mins) => { const h = Math.floor(mins / 60), m = mins % 60; return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
  const longDate = (d) => `${DAY[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`;

  const upcomingDays = () => {
    const out = []; const d = new Date(); d.setHours(0, 0, 0, 0);
    for (let i = 1; out.length < 12 && i < 40; i++) {
      const x = new Date(d); x.setDate(d.getDate() + i);
      if (HOURS[x.getDay()]) out.push(x);
    }
    return out;
  };
  const slotsFor = (date, svc, staff) => {
    const [a, b] = HOURS[date.getDay()];
    const out = [];
    for (let t = a * 60; t + svc.mins <= b * 60; t += 30) {
      if (hash(`${dateKey(date)}|${t}|${staff}|${svc.id}`) > 0.36) out.push(t);
    }
    return out;
  };

  let tp = null; let st = null; let lastFocus = null;
  const STEPS = ['service', 'staff', 'time', 'details', 'done'];

  const render = () => {
    const step = STEPS[st.step];
    const svc = st.service && byId(st.service);
    const stf = STAFF.find((s) => s.id === st.staff);
    const side = tp.querySelector('.tp__sum');
    side.innerHTML = `
      <div class="tp__row ${svc ? '' : 'tp__row--empty'}"><small>Service</small><b>${svc ? esc(svc.name) : 'Not chosen yet'}</b>${svc ? `<span>${svc.mins} min · ${money(svc.price)}</span>` : ''}</div>
      <div class="tp__row ${stf ? '' : 'tp__row--empty'}"><small>With</small><b>${stf ? esc(stf.name) : 'Not chosen yet'}</b></div>
      <div class="tp__row ${st.date && st.time != null ? '' : 'tp__row--empty'}"><small>When</small><b>${st.date && st.time != null ? longDate(st.date) : 'Not chosen yet'}</b>${st.date && st.time != null ? `<span>${fmtTime(st.time)}</span>` : ''}</div>`;
    tp.querySelectorAll('.tp__steps i').forEach((el, n) => el.classList.toggle('on', n <= Math.min(st.step, 3)));
    tp.querySelector('.tp__steps').hidden = step === 'done';

    const main = tp.querySelector('.tp__body');
    const title = tp.querySelector('.tp__title');
    const lede = tp.querySelector('.tp__lede');
    const next = tp.querySelector('.tp__next');
    const back = tp.querySelector('.tp__back');
    const foot = tp.querySelector('.tp__foot');
    back.hidden = st.step === 0 || step === 'done';
    foot.hidden = step === 'done';
    next.textContent = step === 'details' ? 'Confirm booking' : 'Continue';

    if (step === 'service') {
      title.textContent = 'Choose a service'; lede.textContent = 'What would you like to book?';
      main.innerHTML = SERVICES.map((g) => `<div class="tp__group">${g.group}</div><div class="tp__list">${g.items.map((s) =>
        `<button type="button" class="tp__opt ${st.service === s.id ? 'is-sel' : ''}" data-svc="${s.id}"><b>${esc(s.name)}</b><em>${money(s.price)}</em><span>${s.mins} min · ${esc(s.note)}</span></button>`).join('')}</div>`).join('');
      next.disabled = !st.service;
    } else if (step === 'staff') {
      title.textContent = 'Who would you like?'; lede.textContent = 'Choose a favourite, or let us find the soonest time.';
      main.innerHTML = `<div class="tp__list">${STAFF.map((s) =>
        `<button type="button" class="tp__opt ${st.staff === s.id ? 'is-sel' : ''}" data-staff="${s.id}"><b>${esc(s.name)}</b><span>${esc(s.role)}</span></button>`).join('')}</div>`;
      next.disabled = !st.staff;
    } else if (step === 'time') {
      title.textContent = 'Pick a time'; lede.textContent = `${svc.name} · ${svc.mins} min`;
      const days = upcomingDays();
      if (!st.date) st.date = days[0];
      const slots = slotsFor(st.date, svc, st.staff);
      main.innerHTML = `<div class="tp__days">${days.map((d) =>
        `<button type="button" class="tp__day ${dateKey(d) === dateKey(st.date) ? 'is-sel' : ''}" data-day="${dateKey(d)}"><small>${DAY[d.getDay()]}</small><b>${d.getDate()}</b><small>${MON[d.getMonth()]}</small></button>`).join('')}</div>
        ${slots.length ? `<div class="tp__slots">${slots.map((t) => `<button type="button" class="tp__slot ${st.time === t ? 'is-sel' : ''}" data-time="${t}">${fmtTime(t)}</button>`).join('')}</div>` : '<p class="tp__none">Fully booked that day. Try another date.</p>'}`;
      next.disabled = st.time == null;
    } else if (step === 'details') {
      title.textContent = 'Your details'; lede.textContent = `${longDate(st.date)} at ${fmtTime(st.time)} with ${stf.name}`;
      main.innerHTML = `<form class="tp__form" novalidate>
        <div class="tp__f"><label for="tp-name">Full name</label><input id="tp-name" autocomplete="name" value="${esc(st.name || '')}" required></div>
        <div class="tp__2">
          <div class="tp__f"><label for="tp-email">Email</label><input id="tp-email" type="email" autocomplete="email" value="${esc(st.email || '')}" required></div>
          <div class="tp__f"><label for="tp-phone">Mobile (optional)</label><input id="tp-phone" type="tel" autocomplete="tel" value="${esc(st.phone || '')}"></div>
        </div>
        <label class="tp__check"><input type="checkbox" id="tp-sms" ${st.sms ? 'checked' : ''}><span>Text me a reminder the day before. Message and data rates may apply; reply STOP to opt out.</span></label>
      </form>`;
      next.disabled = false;
    } else {
      title.textContent = ''; lede.textContent = '';
      main.innerHTML = `<div class="tp__done">
        <div class="tp__tick"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
        <h3>You are booked in, ${esc((st.name || '').split(' ')[0] || 'friend')}</h3>
        <p>A confirmation is on its way${st.email ? ' to ' + esc(st.email) : ''}${st.sms && st.phone ? ', with a reminder text the day before' : ''}. You can reschedule or cancel from the link inside.</p>
        <div class="tp__card"><b>${esc(svc.name)}</b><span>${longDate(st.date)} at ${fmtTime(st.time)}</span><span>with ${esc(stf.name)} · ${money(svc.price)}</span></div>
        <button type="button" class="tp__ics">Add to calendar</button>
        <button type="button" class="tp__next" data-close>Done</button>
      </div>`;
    }
    main.scrollTop = 0;
  };

  const go = (n) => { st.step = n; render(); };

  const confirm = () => {
    const f = tp.querySelector('.tp__form');
    const name = f.querySelector('#tp-name'); const email = f.querySelector('#tp-email');
    st.name = name.value.trim(); st.email = email.value.trim();
    st.phone = f.querySelector('#tp-phone').value.trim(); st.sms = f.querySelector('#tp-sms').checked;
    const badName = st.name.length < 2; const badEmail = !email.checkValidity() || !st.email;
    name.classList.toggle('is-bad', badName); email.classList.toggle('is-bad', badEmail);
    if (badName) { name.focus(); return; } if (badEmail) { email.focus(); return; }
    go(4);
    const svc = byId(st.service);
    setTimeout(() => toast('New booking · Tempo', `${st.name} · ${svc.name} · ${DAY[st.date.getDay()]} ${fmtTime(st.time)}`), 900);
    dispatchEvent(new CustomEvent('tempo:booked', { detail: { service: st.service } }));
  };

  const ics = () => {
    const svc = byId(st.service);
    const s = new Date(st.date); s.setHours(0, st.time, 0, 0);
    const e = new Date(s.getTime() + svc.mins * 60000);
    const f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Maple Street Hair & Beauty//Tempo demo//EN', 'BEGIN:VEVENT', `UID:${Date.now()}@maplestreet.example`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(e)}`, `SUMMARY:${svc.name} at Maple Street Hair & Beauty`, 'LOCATION:418 Maple Street', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/calendar' })); a.download = 'maplestreet-appointment.ics';
    document.body.appendChild(a); a.click(); a.remove();
  };

  const close = () => {
    if (!tp) return;
    const el = tp; tp = null;
    el.classList.remove('is-in');
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    setTimeout(() => el.remove(), 280);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  const onKey = (e) => {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab' || !tp) return;
    const f = [...tp.querySelectorAll('button:not([disabled]):not([hidden]), input, [href]')].filter((x) => x.offsetParent);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const openTempo = (serviceId) => {
    if (tp) return;
    lastFocus = document.activeElement;
    st = { step: 0, service: byId(serviceId) ? serviceId : null, staff: null, date: null, time: null };
    if (st.service) st.step = 1;
    tp = document.createElement('div');
    tp.className = 'tp';
    tp.innerHTML = `
      <div class="tp__modal" role="dialog" aria-modal="true" aria-label="Book an appointment at Maple Street Hair & Beauty">
        <button class="tp__close" type="button" aria-label="Close" data-close>&times;</button>
        <aside class="tp__side">
          <div class="tp__biz"><div class="tp__logo">M</div><div><div class="tp__bizname">Maple Street Hair & Beauty</div><div class="tp__bizsub">Hair · Makeup · Wax</div></div></div>
          <div class="tp__sum"></div>
          <div class="tp__by">Booking by <b>Tempo</b></div>
        </aside>
        <section class="tp__main">
          <div class="tp__steps"><i></i><i></i><i></i><i></i></div>
          <h3 class="tp__title"></h3><p class="tp__lede"></p>
          <div class="tp__body"></div>
          <div class="tp__foot"><button type="button" class="tp__back">‹ Back</button><button type="button" class="tp__next" disabled>Continue</button></div>
        </section>
      </div>`;
    document.body.appendChild(tp);
    document.documentElement.style.overflow = 'hidden';
    render();
    requestAnimationFrame(() => tp.classList.add('is-in'));
    document.addEventListener('keydown', onKey);
    setTimeout(() => (tp && tp.querySelector('.tp__opt, .tp__close') || {}).focus?.(), 60);

    tp.addEventListener('click', (e) => {
      const t = e.target;
      if (t === tp || t.closest('[data-close]')) { close(); return; }
      const svcBtn = t.closest('[data-svc]'); if (svcBtn) { st.service = svcBtn.dataset.svc; st.time = null; render(); return; }
      const stfBtn = t.closest('[data-staff]'); if (stfBtn) { st.staff = stfBtn.dataset.staff; st.time = null; render(); return; }
      const dayBtn = t.closest('[data-day]'); if (dayBtn) { st.date = upcomingDays().find((d) => dateKey(d) === dayBtn.dataset.day); st.time = null; render(); return; }
      const slotBtn = t.closest('[data-time]'); if (slotBtn) { st.time = Number(slotBtn.dataset.time); render(); return; }
      if (t.closest('.tp__ics')) { ics(); return; }
      if (t.closest('.tp__back')) { go(st.step - 1); return; }
      if (t.closest('.tp__foot .tp__next')) { if (STEPS[st.step] === 'details') confirm(); else go(st.step + 1); }
    });
    tp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('.tp__form input')) { e.preventDefault(); confirm(); } });
  };

  function toast(kicker, text) {
    const wrap = document.querySelector('.toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<div class="toast__icon">T</div><div class="toast__k">${esc(kicker)}</div><div class="toast__t">${esc(text)}</div>`;
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-in'));
    setTimeout(() => { el.classList.remove('is-in'); setTimeout(() => el.remove(), 500); }, 6500);
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tempo-open]');
    if (!b) return;
    e.preventDefault();
    openTempo(b.dataset.tempoService);
  });
  /* ---- Hero: next open time, straight from the booking engine ---- */
  const nextEl = document.getElementById('next-free');
  if (nextEl) {
    const svc = byId('womens');
    for (const d of upcomingDays()) {
      const slots = slotsFor(d, svc, 'any');
      if (slots.length) {
        nextEl.innerHTML = `<span class="dot"></span>Next open time: <button type="button" data-tempo-open data-tempo-service="womens">${longDate(d)} at ${fmtTime(slots[0])}</button>`;
        nextEl.hidden = false; break;
      }
    }
  }
})();
