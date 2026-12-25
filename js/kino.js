// Layout aplikasi ala HP-Kino. Isinya dari APPS di js/data.js
(() => {
  const win = document.getElementById('appWindow');
  const BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const CHEV = '<svg class="chev" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6"/></svg>';
  const BACK = '<svg viewBox="0 0 12 21" style="width:12px;height:21px;fill:none;stroke:currentColor;stroke-width:2.6"><path d="M10 2L2 10.5 10 19"/></svg>';
  function page({ cls = '', back = '', big = '', body = '', sub = false, footer = '', title = '' }) {
    const el = document.createElement('div');
    el.className = `kw win ${cls}${sub ? ' sub' : ''}`;
    el.innerHTML = `<div class="nav"><button class="back">${sub ? BACK : ''}${back}</button><h2>${title}</h2><div class="act"></div></div><div class="body">${big ? `<div class="bigtitle">${big}</div>` : ''}${body}</div>${footer}`;
    if (sub) el.querySelector('.back').onclick = () => el.remove();
    return win.appendChild(el);
  }
  const each = (el, fn) => el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => fn(+b.dataset.i));
  const row = (i, a, b, c = '') => `<button class="row" data-i="${i}" style="width:100%"><div class="rt"><div class="r1"><b>${a}</b><span>${c}</span></div><div class="r2">${b}</div></div></button>`;
  const note = (cls, back, head, small, text) => page({ cls, back, sub: true, body: `<div class="notebody" style="white-space:normal"><p style="color:#8e8e93">${small}</p><h3>${head}</h3><p>${text}</p></div>` });

  const apps = {
    notes(list) {
      const el = page({ cls: 'notes', back: 'Folder', big: 'Catatan', body: `<div class="list">${list.map((n, i) => row(i, n[0], `${n[1]} &nbsp;${n[2].split('<br>')[0]}`)).join('')}</div><div style="text-align:center;color:#8e8e93;font-size:12px">${list.length} Catatan</div>` });
      each(el, i => note('notes notepage', 'Catatan', list[i][0], list[i][1], list[i][2]));
    },
    calendar() {
      const ev = [[-4,'Deadline ilustrasi Nanda','Jangan diajak ngobrol','#af52de'],[0,'Hari Luar Angkasa TK B','Bawa cincin','#ff9500'],[2,'Ulang tahun ke-5 Saka','Kue Saturnus','#ff2d55'],[8,'Makan di rumah Ibu','Rawon','#34c759'],[15,'Planetarium bertiga','3 tiket','#007aff'],[21,'Beli galon','','#8e8e93'],[73,'Anniversary jadian','','#ff2d55']].map(([d, ...r]) => [D(d).slice(0, 10), ...r]);
      const key = d => D(0).slice(0, 0) + `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const today = key(now()); let y = now().getFullYear(), m = now().getMonth(), sel = today;
      const el = page({ cls: 'notepage cal', body: '<div class="calwrap"></div>' });
      const draw = () => {
        let cells = '<span></span>'.repeat(new Date(y, m, 1).getDay());
        for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
          const x = new Date(y, m, d), k = key(x);
          cells += `<span data-k="${k}" class="${k === today ? 'today' : ''} ${k === sel ? 'sel' : ''} ${x.getDay() % 6 ? '' : 'wk'} ${ev.some(e => e[0] === k) ? 'ev' : ''}"><b>${d}</b></span>`;
        }
        const list = ev.filter(e => e[0] === sel);
        el.querySelector('.back').textContent = y;
        el.querySelector('.calwrap').innerHTML = `<div class="calbar"><div class="bigtitle" style="color:#ff3b30;padding:0">${BULAN[m]}</div><div><button class="cm" data-d="-1">‹</button><button class="cm" data-d="1">›</button></div></div><div class="calhead">${[...'MSSRKJS'].map(d => `<span>${d}</span>`).join('')}</div><div class="calgrid">${cells}</div><div class="caldate">${new Date(sel + 'T00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}</div>` +
          (list.map(e => `<div class="evrow"><i style="background:${e[3]}"></i><div style="flex:1"><div class="et">${e[1]}</div><div class="es">${e[2]}</div></div><div class="es">seharian</div></div>`).join('') || '<div style="padding:14px 16px;color:#8e8e93">Tidak Ada Acara</div>');
        el.querySelectorAll('[data-k]').forEach(c => c.onclick = () => { sel = c.dataset.k; draw(); });
        el.querySelectorAll('.cm').forEach(b => b.onclick = () => { const x = new Date(y, m + +b.dataset.d, 1); y = x.getFullYear(); m = x.getMonth(); draw(); });
      };
      draw();
    },
    clock() {
      const al = [['06.00','Mas bangun',1],['11.30','Jemput Saka',1],['05.45','INI BENERAN',0],['19.58','Alarm',1]];
      page({ cls: 'dark-app', back: 'Edit', big: 'Alarm', body: `<div class="sectionh">Lainnya</div><div class="list">${al.map(([t, l, on]) => `<div class="row alarm"><div class="rt"><div class="at" style="${on ? '' : 'color:#8e8e93'}">${t}</div><div class="r2">${l}</div></div><i class="sw ${on ? 'on' : 'off'}"></i></div>`).join('')}</div>` });
    },
    weather() {
      const cloud = '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.4 2A3 3 0 0 0 7 18z" fill="#fff"/></svg>';
      const h = now().getHours();
      page({ cls: 'weather', body: `<div class="wbig"><div class="c">Jakarta</div><div class="t">28°</div><div class="s">Berawan</div><div class="s">T:30° R:24°</div></div><div class="wcard"><div class="wt">Prakiraan per jam</div><div class="wrow">${[0,1,2,3,4,5].map(i => `<div><span>${i ? String((h + i) % 24).padStart(2, '0') : 'Skrg'}</span>${cloud}<span>${28 - (i > 2)}°</span></div>`).join('')}</div></div><div class="wcard"><div class="wt">Prakiraan 5 hari</div>${[0,1,2,3,4].map(i => `<div style="display:flex;justify-content:space-between;padding:7px 0"><span>${i ? new Date(+now() + i * 864e5).toLocaleDateString('id-ID', { weekday: 'short' }) : 'Hari ini'}</span><span>24° — ${30 - i % 3}°</span></div>`).join('')}</div>` });
    },
    settings() {
      const rows = list => `<div class="list">${list.map(([c, t, v = '']) => `<div class="row"><div class="sicon" style="background:${c}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/></svg></div><div class="rt"><div class="r1">${t}<span>${v}</span></div></div>${CHEV}</div>`).join('')}</div>`;
      page({ big: 'Pengaturan', body: `<div class="list"><div class="row"><div class="rt"><div class="r1" style="font-size:20px">Ranu</div><div class="r2">Akun Apple, iCloud, dan lainnya</div></div>${CHEV}</div></div>` + rows([['#ff9500','Mode Pesawat'],['#007aff','Wi-Fi','Rumah'],['#007aff','Bluetooth','Nyala'],['#34c759','Seluler']]) + rows([['#ff3b30','Notifikasi'],['#8e8e93','Umum'],['#34c759','Baterai','75%'],['#5856d6','Durasi Layar','iPad Saka 1 j']]) });
    },
    phone(calls) {
      const el = page({ cls: 'notepage', back: 'Edit', big: 'Terkini', body: `<div class="list">${calls.map((c, i) => row(i, c[0], 'seluler', c[1])).join('')}</div>` });
      each(el, i => note('notepage', 'Terkini', calls[i][0], 'Transkrip', calls[i][2]));
    },
    mail(list) {
      const el = page({ cls: 'mail', back: 'Kotak Surat', big: 'Kotak Masuk', body: `<div class="list">${list.map((m, i) => row(i, m[0], m[2], m[1])).join('')}</div>` });
      each(el, i => note('mail mread', 'Kotak Masuk', list[i][0], list[i][1], list[i][2]));
    },
    safari(list) {
      page({ cls: 'safari', big: 'Riwayat', body: `<div class="sfh">Hari Ini</div><div class="list">${list.map(r => `<div class="row"><div class="sfic">G</div><div class="rt"><div class="r1" style="font-size:16px">${r[0]}</div><div class="r2">google.com</div></div></div>`).join('')}</div>`, footer: '<div class="sbar">Cari atau masukkan situs web</div>' });
    },
    health() {
      const lost = DAY >= 21, bars = (col, v) => `<div style="display:flex;gap:8px;align-items:flex-end;height:60px;margin-top:10px">${v.map((x, i) => `<i style="flex:1;height:${lost && i > 4 ? 3 : x}%;background:${col};border-radius:3px"></i>`).join('')}</div>`;
      page({ cls: 'healthapp', big: 'Ringkasan', body: `<div class="sectionh">Favorit</div><div class="hcard"><b style="color:#ff9500">Langkah</b><p>${lost ? 0 : '4.200'} langkah</p>${bars('#ff9500', [60,75,50,90,65,70,55])}</div><div class="hcard"><b style="color:#5e5ce6">Tidur</b><p>${lost ? 'Belum ada data' : '6 j 10 mnt'}</p>${bars('#5e5ce6', [70,60,80,65,75,50,68])}</div>` });
    },
    findmy(list) {
      page({ cls: 'findapp', body: `<svg class="fm-map" viewBox="0 0 160 160" preserveAspectRatio="xMidYMid slice"><rect width="160" height="160" fill="#dcead2"/><path d="M-10 110L170 50M40 -10L110 170" stroke="#fff" stroke-width="9"/>${DAY < 21 ? '<circle cx="80" cy="80" r="8" fill="#007aff" stroke="#fff" stroke-width="3"/>' : ''}</svg><div class="fm-sheet"><div class="fm-grab"></div><div class="fm-h">Orang</div>${list.map(p => `<div class="fm-row"><div class="rt"><b>${p[0]}</b><span>${p[2]}</span></div></div>`).join('')}</div>` });
    },
    music() {
      page({ cls: 'music', big: 'Lagu yang Disukai', body: `<div class="list">${[1,2,3,4,5].map(i => `<div class="row song"><div class="sart"></div><div class="rt"><div class="r1">Lagu ${i}</div><div class="r2">Lngshot</div></div></div>`).join('')}</div>` });
    },
  };
  document.addEventListener('app:open', () => {
    win.querySelectorAll('.kw').forEach(e => e.remove());
    const id = win.dataset.app;
    if (apps[id]) apps[id](APPS[id] || []);
  });
})();
