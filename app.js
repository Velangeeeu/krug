const lang = localStorage.getItem('krug-lang') || 'ru';
const WORDS = {"Почта": ["Email", "E-Mail", "Correo", "E-mail", "Пошта", "E-posta"], "Код из письма": ["Code from email", "Code aus der E-Mail", "Código del correo", "Code reçu par e-mail", "Код із листа", "E-postadaki kod"], "Получить код": ["Get code", "Code anfordern", "Obtener código", "Recevoir le code", "Отримати код", "Kod al"], "Войти": ["Sign in", "Anmelden", "Entrar", "Se connecter", "Увійти", "Giriş yap"], "Код отправлен": ["Code sent", "Code gesendet", "Código enviado", "Code envoyé", "Код надіслано", "Kod gönderildi"], "Юзернейм (a-z, 0-9, _)": ["Username (a-z, 0-9, _)", "Benutzername (a-z, 0-9, _)", "Usuario (a-z, 0-9, _)", "Pseudo (a-z, 0-9, _)", "Юзернейм (a-z, 0-9, _)", "Kullanıcı adı (a-z, 0-9, _)"], "Юзернейм": ["Username", "Benutzername", "Usuario", "Pseudo", "Юзернейм", "Kullanıcı adı"], "Имя": ["Name", "Name", "Nombre", "Nom", "Ім’я", "Ad"], "О себе": ["Bio", "Über mich", "Sobre mí", "Bio", "Про себе", "Hakkımda"], "Профиль": ["Profile", "Profil", "Perfil", "Profil", "Профіль", "Profil"], "Сохранить изменения": ["Save changes", "Speichern", "Guardar", "Enregistrer", "Зберегти", "Kaydet"], "Выйти": ["Log out", "Abmelden", "Cerrar sesión", "Se déconnecter", "Вийти", "Çıkış yap"], "Написать": ["Message", "Schreiben", "Escribir", "Écrire", "Написати", "Mesaj yaz"], "Поиск": ["Search", "Suchen", "Buscar", "Rechercher", "Пошук", "Ara"], "Все": ["All", "Alle", "Todos", "Tous", "Усі", "Tümü"], "Личные": ["Personal", "Privat", "Privados", "Privés", "Особисті", "Kişisel"], "Группы": ["Groups", "Gruppen", "Grupos", "Groupes", "Групи", "Gruplar"], "Каналы": ["Channels", "Kanäle", "Canales", "Canaux", "Канали", "Kanallar"], "Новая группа": ["New group", "Neue Gruppe", "Nuevo grupo", "Nouveau groupe", "Нова група", "Yeni grup"], "Новый канал": ["New channel", "Neuer Kanal", "Nuevo canal", "Nouveau canal", "Новий канал", "Yeni kanal"], "Найди человека по юзернейму, чтобы начать разговор.": ["Find someone by username to start chatting.", "Suche einen Benutzernamen, um zu chatten.", "Busca por usuario para chatear.", "Cherchez un pseudo pour discuter.", "Знайди людину за юзернеймом.", "Sohbet için kullanıcı adı ara."], "Сообщение": ["Message", "Nachricht", "Mensaje", "Message", "Повідомлення", "Mesaj"], "Голосовое": ["Voice message", "Sprachnachricht", "Mensaje de voz", "Message vocal", "Голосове", "Sesli mesaj"], "Кружок": ["Video message", "Videonachricht", "Videomensaje", "Message vidéo", "Відеокружок", "Video mesaj"], "Отправить": ["Send", "Senden", "Enviar", "Envoyer", "Надіслати", "Gönder"], "Отменить запись": ["Cancel recording", "Aufnahme abbrechen", "Cancelar grabación", "Annuler l’enregistrement", "Скасувати запис", "Kaydı iptal et"], "Отмена": ["Cancel", "Abbrechen", "Cancelar", "Annuler", "Скасувати", "İptal"], "Готово": ["Done", "Fertig", "Listo", "OK", "Готово", "Tamam"], "📋 Копировать": ["📋 Copy", "📋 Kopieren", "📋 Copiar", "📋 Copier", "📋 Копіювати", "📋 Kopyala"], "Скопировано": ["Copied", "Kopiert", "Copiado", "Copié", "Скопійовано", "Kopyalandı"], "↪ Переслать": ["↪ Forward", "↪ Weiterleiten", "↪ Reenviar", "↪ Transférer", "↪ Переслати", "↪ İlet"], "Переслать в…": ["Forward to…", "Weiterleiten an…", "Reenviar a…", "Transférer à…", "Переслати в…", "Şuraya ilet…"], "🗑 Удалить": ["🗑 Delete", "🗑 Löschen", "🗑 Eliminar", "🗑 Supprimer", "🗑 Видалити", "🗑 Sil"], "Удалить сообщение?": ["Delete message?", "Nachricht löschen?", "¿Eliminar mensaje?", "Supprimer le message ?", "Видалити повідомлення?", "Mesaj silinsin mi?"], "Оно исчезнет у всех.": ["It will disappear for everyone.", "Sie verschwindet für alle.", "Desaparecerá para todos.", "Il disparaîtra pour tous.", "Воно зникне у всіх.", "Herkesten silinecek."], "Удалить": ["Delete", "Löschen", "Eliminar", "Supprimer", "Видалити", "Sil"], "Удалить чат": ["Delete chat", "Chat löschen", "Eliminar chat", "Supprimer le chat", "Видалити чат", "Sohbeti sil"], "Удалить чат?": ["Delete chat?", "Chat löschen?", "¿Eliminar chat?", "Supprimer le chat ?", "Видалити чат?", "Sohbet silinsin mi?"], "Покинуть чат": ["Leave chat", "Chat verlassen", "Salir del chat", "Quitter le chat", "Покинути чат", "Sohbetten ayrıl"], "Покинуть чат?": ["Leave chat?", "Chat verlassen?", "¿Salir del chat?", "Quitter le chat ?", "Покинути чат?", "Sohbetten ayrılınsın mı?"], "Покинуть": ["Leave", "Verlassen", "Salir", "Quitter", "Покинути", "Ayrıl"], "Добавить участника": ["Add member", "Mitglied hinzufügen", "Añadir miembro", "Ajouter un membre", "Додати учасника", "Üye ekle"], "Добавить": ["Add", "Hinzufügen", "Añadir", "Ajouter", "Додати", "Ekle"], "Пароль": ["Password", "Passwort", "Contraseña", "Mot de passe", "Пароль", "Şifre"], "Регистрация или вход по коду": ["Sign up or use a code", "Registrieren oder per Code", "Registro o acceso con código", "Inscription ou connexion par code", "Реєстрація або вхід за кодом", "Kayıt veya kodla giriş"], "Настройки": ["Settings", "Einstellungen", "Ajustes", "Réglages", "Налаштування", "Ayarlar"], "Чаты": ["Chats", "Chats", "Chats", "Discussions", "Чати", "Sohbetler"], "Сменить пароль": ["Change password", "Passwort ändern", "Cambiar contraseña", "Changer le mot de passe", "Змінити пароль", "Şifreyi değiştir"], "Пароль (от 8 символов)": ["Password (8+ characters)", "Passwort (ab 8 Zeichen)", "Contraseña (mín. 8)", "Mot de passe (8 min.)", "Пароль (від 8 символів)", "Şifre (en az 8)"], "Пароль сохранён": ["Password saved", "Passwort gespeichert", "Contraseña guardada", "Mot de passe enregistré", "Пароль збережено", "Şifre kaydedildi"], "Файл": ["File", "Datei", "Archivo", "Fichier", "Файл", "Dosya"], "Файл больше 10 МБ": ["File is over 10 MB", "Datei über 10 MB", "Más de 10 MB", "Plus de 10 Mo", "Файл понад 10 МБ", "Dosya 10 MB’tan büyük"], "Общие группы": ["Common groups", "Gemeinsame Gruppen", "Grupos en común", "Groupes en commun", "Спільні групи", "Ortak gruplar"], "Заблокировать": ["Block", "Blockieren", "Bloquear", "Bloquer", "Заблокувати", "Engelle"], "Разблокировать": ["Unblock", "Entsperren", "Desbloquear", "Débloquer", "Розблокувати", "Engeli kaldır"], "Устройства": ["Devices", "Geräte", "Dispositivos", "Appareils", "Пристрої", "Cihazlar"], "Фото или видео": ["Photo or video", "Foto oder Video"], "Документ": ["Document", "Dokument"], "Музыка": ["Music", "Musik"], "Медиа": ["Media", "Medien"], "Ссылки": ["Links", "Links"], "Владелец": ["Owner", "Inhaber"], "Админ": ["Admin", "Admin"], "Участник": ["Member", "Mitglied"], "Снять админа": ["Remove admin", "Admin entfernen"], "Назначить админом": ["Make admin", "Zum Admin machen"], "Просмотр": ["Preview", "Vorschau"], "Выбрать": ["Select", "Auswählen"], "Выбрано": ["Selected", "Ausgewählt"], "Эти сообщения удалить нельзя": ["You can’t delete these", "Nicht löschbar"], "Чужие сообщения останутся.": ["Others’ messages will stay.", "Fremde Nachrichten bleiben."]};
const tr = s => WORDS[s]?.[['en', 'de', 'es', 'fr', 'uk', 'tr'].indexOf(lang)] || s;
function langSelect() { const e = document.createElement('select'); for (const [v, t] of [['ru', 'Русский'], ['en', 'English'], ['de', 'Deutsch'], ['es', 'Español'], ['fr', 'Français'], ['uk', 'Українська'], ['tr', 'Türkçe']]) e.add(new Option(t, v, false, v === lang)); e.onchange = () => { localStorage.setItem('krug-lang', e.value); location.reload(); }; return e; }
document.addEventListener('keydown', e => { if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.target.closest('input,textarea,select') && !document.querySelector('.modal-backdrop')) document.querySelector('footer input')?.focus(); });
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY), app = document.getElementById('app');
let me, priv, open = null, seq = 0; const media = {};
let live; const files = {};
let multi = null;
let selected = null, actionBar = null;
const themes = { dark: 'Telegram', ocean: 'Ocean', violet: 'Violet', sunset: 'Sunset', day: 'Day' };
function setTheme(theme) { const value = themes[theme] ? theme : 'dark'; document.body.dataset.theme = value; localStorage.setItem('krug-theme', value); }
setTheme(localStorage.getItem('krug-theme') || 'dark');
// всё через textContent: защита от XSS
function h(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids.flat(Infinity).filter(x => x != null && x !== false)); return e; }
const btn = (t, onclick, className = '') => h('button', { onclick, className, type: 'button' }, t);
const av = p => p?.avatar ? h('img', { className: 'av', src: p.avatar, alt: '' }) : h('div', { className: 'av' }, (p?.name || p?.username || '#')[0].toUpperCase());
const ok = r => { if (r.error) { toast(r.error.message); throw r.error; } return r.data; };
const screen = (head, body, foot, isList) => {
  unselect(); const side = document.getElementById('side'), parts = [h('header', {}, head), h('main', {}, body), foot || ''];
  if (isList && wide.matches) { side.replaceChildren(...parts); if (!open) { app.dataset.s = 'other'; app.replaceChildren(); } } else { app.dataset.s = isList ? 'list' : 'other'; app.replaceChildren(...parts); }
};
function enterSubView() {
  if (!history.state?.krugHome && !history.state?.krugSub) history.pushState({ krugHome: true }, '', location.href);
  history.pushState({ krugSub: true }, '', location.href);
}
function backToList() { if (history.state?.krugSub) history.back(); else list(); }
window.addEventListener('popstate', e => {
  if (e.state?.krugHome || e.state?.krugSub) { rec?.cancel(); open = null; list(); }
});

// --- окна внутри сайта ---
function toast(t) { const e = h('div', { className: 'toast', role: 'status' }, t); document.body.append(e); setTimeout(() => e.remove(), 3500); }
function sheet(...kids) { const back = h('div', { className: 'modal-backdrop' }), close = () => back.remove(); back.onclick = e => e.target === back && close(); back.append(h('div', { className: 'sheet' }, ...kids)); document.body.append(back); return close; }
function ask(title, { text, input, type = 'text', yes = tr('Готово'), danger } = {}) {
  return new Promise(res => {
    const field = input && h('input', { placeholder: input, type }), done = v => { close(); res(v); };
    const close = sheet(h('h2', {}, title), text && h('p', {}, text), field, btn(yes, () => done(field ? field.value.trim() : true), danger ? 'danger' : 'primary'), btn(tr('Отмена'), () => done(null)));
    field?.focus();
  });
}
const icon = (svg, label, run, cls) => { const b = btn('', run, cls); b.innerHTML = '<svg viewBox="0 0 24 24">' + svg + '</svg>'; b.title = label; b.setAttribute('aria-label', label); return b; };
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function player(kind, src, mime, id) {
  const total = Number(/;d=(\d+)/.exec(mime || '')?.[1] || 0);
  if (kind === 'circle') {
    const v = h('video', { src, playsInline: true, preload: 'auto' }), box = h('div', { className: 'circle' }, v);
    v.ontimeupdate = () => box.style.setProperty('--p', Math.min(100, v.currentTime / (total || v.duration || 60) * 100) + '%');
    box.onclick = e => { e.stopPropagation(); v.paused ? v.play() : v.pause(); };
    return box;
  }
  const a = new Audio(src), time = h('span', {}, total ? clock(total) : '0:00');
  const bars = Array.from({ length: 28 }, (_, i) => { const x = h('i'); x.style.height = 6 + (id.charCodeAt(i % id.length) * (i + 3)) % 22 + 'px'; return x; });
  const play = btn('▶', () => a.paused ? a.play() : a.pause());
  a.onplay = () => play.textContent = '❚❚'; a.onpause = () => play.textContent = '▶';
  a.ontimeupdate = () => { time.textContent = clock(a.currentTime); bars.forEach((x, i) => x.className = i / 28 < a.currentTime / (total || a.duration || 60) ? 'on' : ''); };
  return h('div', { className: 'voice', onclick: e => e.stopPropagation() }, play, h('div', {}, h('div', { className: 'wave' }, bars), time));
}
async function removeFiles(paths) { if (paths.length) ok(await db.storage.from('media').remove(paths)); }
async function removeChat(c) {
  const whole = c.type === 'direct' || c.owner === me.id;
  if (!await ask(whole ? tr('Удалить чат?') : tr('Покинуть чат?'), { text: whole ? 'Он исчезнет у всех участников вместе с сообщениями.' : '', yes: whole ? tr('Удалить') : tr('Покинуть'), danger: true })) return;
  if (whole) { const m = ok(await db.from('messages').select('body').eq('chat_id', c.id).neq('kind', 'text')); await removeFiles(m.map(x => x.body)); ok(await db.from('chats').delete().eq('id', c.id).select().single()); }
  else ok(await db.from('members').delete().match({ chat_id: c.id, user_id: me.id }));
  backToList();
}
function unselect() { if (multi) { multi.forEach((v, node) => node.classList.remove('sel')); multi = null; } selected = null; actionBar?.remove(); actionBar = null; document.querySelector('.msg.sel')?.classList.remove('sel'); }
document.addEventListener('keydown', e => e.key === 'Escape' && unselect());
function select(node, m, text, canDelete) {
  unselect(); selected = m.id; node.classList.add('sel');
  const act = (label, run, cls) => btn(label, () => { unselect(); run(); }, cls);
  const react = e => act(e, async () => { const mine = m.reactions.find(r => r.user_id === me.id);
    ok(mine?.emoji === e ? await db.from('reactions').delete().match({ message_id: m.id, user_id: me.id }) : await db.from('reactions').upsert({ message_id: m.id, user_id: me.id, emoji: e })); draw(); });
  actionBar = h('div', { className: 'actions' },
    h('div', {}, btn('✕', unselect), text != null && act(tr('📋 Копировать'), async () => { await navigator.clipboard.writeText(text); toast(tr('Скопировано')); }),
      act(tr('↪ Переслать'), () => forward(m)),
      canDelete && act(tr('🗑 Удалить'), async () => { if (!await ask(tr('Удалить сообщение?'), { text: tr('Оно исчезнет у всех.'), yes: tr('Удалить'), danger: true })) return;
        if (m.kind !== 'text') await removeFiles([m.body]); ok(await db.from('messages').delete().eq('id', m.id).select().single()); draw(); }, 'danger')),
    h('div', {}, act('☑ ' + tr('Выбрать'), () => startMulti(node))),
    h('div', {}, ['❤️', '👍', '😂', '🔥', '😢'].map(react)));
  document.body.append(actionBar);
}
// выбор нескольких сообщений
function startMulti(node) { multi = new Map(); toggle(node); }
function toggle(node) {
  if (multi.has(node)) multi.delete(node); else multi.set(node, node.info);
  node.classList.toggle('sel', multi.has(node)); actionBar?.remove();
  if (!multi.size) return unselect();
  const picked = () => [...multi.values()];
  actionBar = h('div', { className: 'actions' }, h('div', {}, btn('✕', unselect), h('b', {}, tr('Выбрано') + ': ' + multi.size),
    btn(tr('↪ Переслать'), () => { const msgs = picked().map(x => x.m); unselect(); forward(...msgs); }),
    btn(tr('🗑 Удалить'), async () => {
      const all = picked(), mine = all.filter(x => x.canDelete).map(x => x.m);
      if (!mine.length) return toast(tr('Эти сообщения удалить нельзя'));
      if (!await ask(tr('Удалить') + ' (' + mine.length + ')?', { text: mine.length < all.length ? tr('Чужие сообщения останутся.') : tr('Оно исчезнет у всех.'), yes: tr('Удалить'), danger: true })) return;
      unselect(); await removeFiles(mine.filter(m => m.kind !== 'text').map(m => m.body));
      ok(await db.from('messages').delete().in('id', mine.map(m => m.id))); draw();
    }, 'danger')));
  document.body.append(actionBar);
}
document.addEventListener('click', e => { const node = multi && e.target.closest('#app .msg'); if (node) { e.preventDefault(); e.stopPropagation(); toggle(node); } }, true);
// правая кнопка мыши или долгое нажатие на телефоне
function selectable(node, run) {
  let timer; const stop = () => clearTimeout(timer);
  node.oncontextmenu = e => { e.preventDefault(); stop(); if (!multi) run(); };
  node.ontouchstart = () => { stop(); if (!multi) timer = setTimeout(run, 450); };
  node.ontouchend = node.ontouchmove = node.ontouchcancel = stop;
  return node;
}
async function forward(...msgs) {
  const from = await chatKey(open.members.find(x => x.user_id === me.id));
  const chats = ok(await db.from('chats').select('*, members(role,key,iv,wpub,user_id, profiles!members_user_id_fkey(*))')).filter(c => c.type !== 'channel' || c.owner === me.id);
  const close = sheet(h('h2', {}, tr('Переслать в…')), chats.map(c => {
    const other = c.type === 'direct' && c.members.find(x => x.user_id !== me.id)?.profiles;
    const title = other ? other.name || other.username : c.title;
    return btn(title, async () => {
      close();
      for (const m of msgs.sort((a, b) => a.created_at.localeCompare(b.created_at))) {
      const key = await chatKey(c.members.find(x => x.user_id === me.id));
      const data = m.kind === 'text' ? un(m.body) : await ok(await db.storage.from('media').download(m.body)).arrayBuffer();
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(m.iv) }, from, data);
      const iv = rnd(), enc = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain);
      let body = b64(m.kind === 'text' ? enc : new ArrayBuffer(0));
      if (m.kind !== 'text') { body = c.id + '/' + crypto.randomUUID(); ok(await db.storage.from('media').upload(body, new Blob([enc]), { contentType: 'application/octet-stream' })); }
      ok(await db.from('messages').insert({ chat_id: c.id, kind: m.kind, mime: m.mime, iv: b64(iv), body }));
      }
      toast('Переслано: ' + title); if (open?.id === c.id) draw();
    });
  }), btn(tr('Отмена'), () => close()));
}

// --- шифрование ---
const b64 = b => { let s = ''; new Uint8Array(b).forEach(c => s += String.fromCharCode(c)); return btoa(s); };
const un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const EC = { name: 'ECDH', namedCurve: 'P-256' }, AES = { name: 'AES-GCM', length: 256 };
const rnd = () => crypto.getRandomValues(new Uint8Array(12));
const shared = async pub => crypto.subtle.deriveKey({ name: 'ECDH', public: await crypto.subtle.importKey('jwk', pub, EC, true, []) }, priv, AES, false, ['wrapKey', 'unwrapKey']);
function idb(mode, fn) { return new Promise((res, rej) => { const o = indexedDB.open('krug', 1); o.onupgradeneeded = () => o.result.createObjectStore('k'); o.onsuccess = () => { const r = fn(o.result.transaction('k', mode).objectStore('k')); r.onsuccess = () => res(r.result); r.onerror = rej; }; o.onerror = rej; }); }
async function newKeys(id) { const k = await crypto.subtle.generateKey(EC, false, ['deriveKey']); const pair = { priv: k.privateKey, pub: await crypto.subtle.exportKey('jwk', k.publicKey) }; await idb('readwrite', s => s.put(pair, id)); return pair; }
const keys = {};
async function chatKey(m) { return keys[m.key] ||= crypto.subtle.unwrapKey('raw', un(m.key), await shared(m.wpub), { name: 'AES-GCM', iv: un(m.iv) }, AES, true, ['encrypt', 'decrypt']); }
async function addMember(chat, key, p) { const iv = rnd(); const w = await crypto.subtle.wrapKey('raw', key, await shared(p.pub), { name: 'AES-GCM', iv }); ok(await db.from('members').insert({ chat_id: chat, user_id: p.id, key: b64(w), iv: b64(iv), wpub: me.pub })); }

// --- вход по коду ---
function login(byCode) {
  const mail = h('input', { type: 'email', placeholder: tr('Почта'), autocomplete: 'username' }), pass = h('input', { type: 'password', placeholder: tr('Пароль'), autocomplete: 'current-password' }), code = h('input', { placeholder: tr('Код из письма'), inputMode: 'numeric', maxLength: 6 });
  let captchaToken; const cap = h('div');
  const captcha = () => turnstile.render(cap, { sitekey: TURNSTILE_KEY, callback: t => captchaToken = t });
  if (TURNSTILE_KEY) window.turnstile ? setTimeout(captcha) : document.head.append(h('script', { src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit', onload: captcha }));
  const call = async p => { const r = await p; if (TURNSTILE_KEY) window.turnstile?.reset(cap); ok(r); };
  screen(h('b', {}, 'Круг'), [langSelect(), mail, cap, byCode === true ? [
      btn(tr('Получить код'), async () => { await call(db.auth.signInWithOtp({ email: mail.value.trim(), options: { captchaToken } })); toast(tr('Код отправлен')); }),
      code, btn(tr('Войти'), async () => { ok(await db.auth.verifyOtp({ email: mail.value.trim(), token: code.value.trim(), type: 'email' })); start(); }),
      btn(tr('Пароль'), () => login(), 'q')
    ] : [pass, btn(tr('Войти'), async () => { await call(db.auth.signInWithPassword({ email: mail.value.trim(), password: pass.value, options: { captchaToken } })); start(); }),
      btn(tr('Регистрация или вход по коду'), () => login(true), 'q')]]);
}
async function savePassword(value) {
  if (value.length < 8) { toast(tr('Пароль (от 8 символов)')); throw new Error('short password'); }
  ok(await db.auth.updateUser({ password: value })); toast(tr('Пароль сохранён'));
}
function settings() {
  const back = btn('‹', backToList, 'back-button'), item = (t, run, cls) => btn(t, run, cls || 'item');
  screen([back, h('b', {}, tr('Настройки'))], [h('div', { className: 'hero' }, av(me), h('h2', {}, me.name || me.username), h('p', {}, '@' + me.username)),
    item('👤 ' + tr('Профиль'), () => { enterSubView(); editProfile(); }),
    item('🔑 ' + tr('Сменить пароль'), async () => { const v = await ask(tr('Сменить пароль'), { input: tr('Пароль (от 8 символов)'), type: 'password' }); if (v) await savePassword(v); }),
    item('💻 ' + tr('Устройства'), () => { enterSubView(); devices(); }),
    h('label', { className: 'item' }, '🎨', themeSelect()),
    h('label', { className: 'item' }, '🌐', langSelect()),
    item(tr('Выйти'), async () => { await db.auth.signOut(); location.reload(); }, 'item danger')]);
}
async function start() {
  const { data } = await db.auth.getSession(); if (!data.session) return login();
  const id = data.session.user.id; me = ok(await db.from('profiles').select().eq('id', id).maybeSingle());
  let pair = await idb('readonly', s => s.get(id));
  if (!pair) {
    if (me && !await ask('Новое устройство', { text: 'Здесь нет твоего ключа. Создать новый? Старые чаты здесь не откроются.', yes: 'Создать ключ' })) return db.auth.signOut().then(login);
    pair = await newKeys(id); if (me) ok(await db.from('profiles').update({ pub: pair.pub }).eq('id', id));
  }
  priv = pair.priv;
  if (!me) { me = { id, pub: pair.pub }; return editProfile(); }
  me.pub = pair.pub; list();
  let timer; if (!live) live = db.channel('all').on('postgres_changes', { event: '*', schema: 'public' }, () => { clearTimeout(timer); timer = setTimeout(() => { if (open && box?.isConnected) draw(); if (wide.matches || (app.dataset.s === 'list' && !app.querySelector('input').value)) list(true); }, 150); }).subscribe();
}

// --- профиль ---
function editProfile() {
  const u = h('input', { placeholder: tr('Юзернейм (a-z, 0-9, _)'), value: me.username || '' }), n = h('input', { placeholder: tr('Имя'), value: me.name || '', maxLength: 40 }),
    bio = h('textarea', { placeholder: tr('О себе'), value: me.bio || '', maxLength: 200 }), file = h('input', { type: 'file', accept: 'image/jpeg,image/png' });
  let avatar = me.avatar || null;
  const pass = !me.username && h('input', { type: 'password', placeholder: tr('Пароль (от 8 символов)'), autocomplete: 'new-password' });
  const preview = h('div', { className: 'profile-avatar' }, av(me)), theme = h('select', { className: 'theme-select', 'aria-label': 'Цвет оформления' },
    ...Object.entries(themes).map(([value, title]) => h('option', { value, selected: (document.body.dataset.theme || 'dark') === value }, title)));
  theme.onchange = () => setTheme(theme.value);
  file.onchange = async () => { const f = file.files[0]; if (!f || !['image/jpeg', 'image/png'].includes(f.type) || f.size > 5 * 1024 * 1024) return toast('Только JPG или PNG до 5 МБ'); const i = await createImageBitmap(f), c = h('canvas', { width: 160, height: 160 }), s = Math.min(i.width, i.height); c.getContext('2d').drawImage(i, (i.width - s) / 2, (i.height - s) / 2, s, s, 0, 0, 160, 160); avatar = c.toDataURL('image/jpeg', .8); preview.replaceChildren(av({ ...me, avatar })); };
  preview.onclick = () => file.click(); preview.title = 'Сменить фото';
  const field = (label, input) => h('label', { className: 'profile-field' }, h('span', {}, label), input);
  const back = btn('‹', backToList, 'q back-button'); back.title = 'Назад к чатам'; back.setAttribute('aria-label', 'Назад к чатам');
  screen(h('div', { className: 'profile-top' }, back, h('div', {}, h('span', { className: 'eyebrow' }, 'ТВОЙ АККАУНТ'), h('b', {}, tr('Профиль')))),
    h('section', { className: 'profile-card' }, h('div', { className: 'profile-card-head' }, preview, h('div', {}, h('h2', {}, me.name || me.username || 'Твой профиль'), h('p', {}, me.username ? '@' + me.username : 'Добавь имя и юзернейм'))),
      h('div', { className: 'profile-fields' }, field(tr('Юзернейм'), u), field(tr('Имя'), n), field(tr('О себе'), bio), pass && field(tr('Пароль'), pass)),
      field('Фотография · JPG или PNG, до 5 МБ', file),
      h('div', { className: 'theme-row' }, h('div', {}, h('b', {}, 'Оформление'), h('span', {}, 'Выбери цвет и настроение приложения')), theme),
      h('div', { className: 'profile-actions' }, btn(tr('Сохранить изменения'), async () => {
    const row = { id: me.id, username: u.value.trim().toLowerCase(), name: n.value.trim(), bio: bio.value.trim(), avatar, pub: me.pub };
    if (pass && pass.value) await savePassword(pass.value);
    ok(await db.from('profiles').upsert(row)); me = row; start();
  }), me.username && btn(tr('Выйти'), async () => { await db.auth.signOut(); location.reload(); }, 'q'))));
}
async function content(m, key) {
  try {
    const dec = d => crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(m.iv) }, key, d);
    if (m.kind === 'text') { const plain = new TextDecoder().decode(await dec(un(m.body))); return { plain, node: linkify(plain) }; }
    files[m.id] ||= (async () => dec(await ok(await db.storage.from('media').download(m.body)).arrayBuffer()))();
    const buf = await files[m.id];
    if (m.kind === 'file') return { node: fileView(buf, m.id) };
    media[m.id] ||= URL.createObjectURL(new Blob([buf], { type: m.mime }));
    return { node: player(m.kind, media[m.id], m.mime, m.id) };
  } catch { delete files[m.id]; return { node: '🔒' }; }
}
function gallery(c) {
  const out = h('div', { className: 'gallery' }), bar = h('div', { className: 'tabs' });
  const show = async (tab, b) => {
    [...bar.children].forEach(x => x.classList.toggle('act', x === b)); out.dataset.tab = tab; out.replaceChildren('…');
    const key = await chatKey(c.members.find(x => x.user_id === me.id)), kinds = { voice: ['voice'], circle: ['circle'], links: ['text'] }[tab] || ['file'];
    const rows = ok(await db.from('messages').select().eq('chat_id', c.id).in('kind', kinds).order('created_at', { ascending: false }).limit(100));
    const found = [];
    for (const m of rows) {
      const r = await content(m, key);
      if (tab === 'links') found.push(...(r.plain?.match(/https?:\/\/[^\s]+/g) || []).map(u => h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, u)));
      else if (tab === 'media' || tab === 'docs') { if (!!r.node.querySelector?.('img,video') === (tab === 'media')) found.push(r.node); }
      else found.push(r.node);
    }
    if (out.dataset.tab === tab) out.replaceChildren(...found.length ? found : ['—']);
  };
  bar.append(...[['media', tr('Медиа')], ['voice', tr('Голосовое')], ['circle', tr('Кружок')], ['docs', tr('Файл')], ['links', tr('Ссылки')]].map(([k, t]) => { const b = btn(t, () => show(k, b)); return b; }));
  show('media', bar.firstChild);
  return [bar, out];
}
async function viewProfile(p) {
  const all = ok(await db.from('chats').select('*, members(role,key,iv,wpub,user_id, profiles!members_user_id_fkey(*))'));
  const has = c => c.members.some(m => m.user_id === p.id), other = p.id !== me.id;
  const common = all.filter(c => c.type === 'group' && has(c)), dm = other && all.find(c => c.type === 'direct' && has(c));
  const blocked = ok(await db.from('blocks').select().eq('blocker', me.id).eq('blocked', p.id)).length > 0;
  screen([btn('‹', backToList, 'back-button'), h('b', {}, p.name || p.username)], [h('div', { className: 'hero' }, av(p), h('h2', {}, p.name || p.username), h('p', {}, '@' + p.username), h('p', {}, p.bio || '')),
    other && btn(tr('Написать'), () => direct(p), 'primary'),
    other && btn(blocked ? tr('Разблокировать') : tr('Заблокировать'), async () => { ok(blocked ? await db.from('blocks').delete().match({ blocker: me.id, blocked: p.id }) : await db.from('blocks').insert({ blocker: me.id, blocked: p.id })); viewProfile(p); }, 'item danger'),
    other && common.length && h('p', { className: 'empty-chats' }, tr('Общие группы') + ': ' + common.length),
    other && common.map(c => btn('👥 ' + c.title, () => { open = c; draw(true); }, 'item')),
    dm ? gallery(dm) : null].flat().filter(Boolean));
}
async function chatInfo(c) {
  c = open = { ...c, ...ok(await db.from('chats').select('*, members(role,key,iv,wpub,user_id, profiles!members_user_id_fkey(*))').eq('id', c.id).single()) };
  const owner = c.owner === me.id, admin = owner || c.members.find(m => m.user_id === me.id)?.role === 'admin';
  const people = c.members.map(m => {
    const p = m.profiles, role = m.user_id === c.owner ? tr('Владелец') : m.role === 'admin' ? tr('Админ') : tr('Участник'), at = { chat_id: c.id, user_id: m.user_id };
    const manage = m.user_id !== me.id && m.user_id !== c.owner && (owner || (admin && m.role !== 'admin'));
    return h('div', { className: 'item', onclick: () => { enterSubView(); viewProfile(p); } }, av(p), h('div', {}, p.name || p.username, h('br'), h('small', {}, role)),
      manage && btn('⋮', e => { e.stopPropagation(); const close = sheet(
        owner && btn(m.role === 'admin' ? tr('Снять админа') : tr('Назначить админом'), async () => { close(); ok(await db.from('members').update({ role: m.role === 'admin' ? 'member' : 'admin' }).match(at).select().single()); chatInfo(c); }, 'item'),
        btn(tr('Удалить'), async () => { close(); ok(await db.from('members').delete().match(at).select().single()); chatInfo(c); }, 'item danger')); }, 'back-button'));
  });
  screen([btn('‹', () => { open = c; draw(true); }, 'back-button'), h('b', {}, c.title)], [h('div', { className: 'hero' }, av({ name: c.title }), h('h2', {}, c.title), h('p', {}, c.members.length + ' · ' + tr('Участник'))),
    admin && btn(tr('Добавить участника'), async () => { await invite(); chatInfo(c); }, 'primary'), ...people, ...gallery(c)].filter(Boolean));
}
async function devices() {
  const list = ok(await db.rpc('my_sessions')), { data } = await db.auth.getSession();
  const current = JSON.parse(atob(data.session.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).session_id;
  const rows = await Promise.all(list.map(async s => {
    let place = '—'; try { const g = await (await fetch('https://ipwho.is/' + encodeURIComponent(s.ip))).json(); if (g.success) place = g.city + ', ' + g.country; } catch {}
    const ua = s.user_agent || '', os = /iPhone|iPad|Android|Windows|Mac OS|Linux/.exec(ua)?.[0] || '?', app = /Edg|OPR|Firefox|Chrome|Safari/.exec(ua)?.[0] || '';
    return h('div', { className: 'item' }, h('div', {}, h('b', {}, os + ' · ' + app + (s.id === current ? ' ✅' : '')), h('div', {}, s.ip + ' · ' + place), h('small', {}, new Date(s.seen).toLocaleString(lang))),
      s.id !== current && btn('✕', async () => { ok(await db.rpc('end_session', { sid: s.id })); devices(); }, 'q danger'));
  }));
  screen([btn('‹', backToList, 'back-button'), h('b', {}, tr('Устройства'))], rows);
}
function themeSelect() { const e = h('select', {}, Object.entries(themes).map(([value, t]) => h('option', { value, selected: document.body.dataset.theme === value }, t))); e.onchange = () => setTheme(e.value); return e; }

// --- список, поиск, создание ---
const wide = matchMedia('(min-width: 900px)'); let tab = 'all';
wide.onchange = () => { if (me?.username && !open) list(); };
const hm = d => new Date(d).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' });
async function preview(c) {
  const m = c.messages[0]; if (!m) return '';
  if (m.kind === 'file') return '📎 ' + tr('Файл');
  if (m.kind !== 'text') return m.kind === 'voice' ? '🎤 ' + tr('Голосовое') : '⭕ ' + tr('Кружок');
  try { const key = await chatKey(c.members.find(x => x.user_id === me.id)); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(m.iv) }, key, un(m.body))); } catch { return '🔒'; }
}
async function list(keep) {
  if (!keep) { open = null; seq++; }
  const chats = ok(await db.from('chats').select('*, members(role,key,iv,wpub,user_id, profiles!members_user_id_fkey(*)), messages(kind,iv,body,created_at)').order('created_at', { referencedTable: 'messages', ascending: false }).limit(1, { referencedTable: 'messages' }));
  chats.sort((x, y) => (y.messages[0]?.created_at || '').localeCompare(x.messages[0]?.created_at || ''));
  const row = (p, title, sub, go, time) => h('div', { className: 'row', role: 'button', tabIndex: 0, onclick: go, onkeydown: e => { if (e.key === 'Enter') go(); } },
    av(p), h('div', { className: 'chat-copy' }, h('b', {}, title, time && h('time', {}, hm(time))), h('span', {}, sub)));
  const items = await Promise.all(chats.map(async c => {
    const other = c.type === 'direct' ? c.members.find(m => m.user_id !== me.id)?.profiles : null, title = other ? other.name || other.username : c.title;
    const item = { type: c.type, node: row(other || { name: title }, title, await preview(c), e => { rec?.cancel(); document.querySelector('.row.sel')?.classList.remove('sel'); e?.currentTarget?.classList.add('sel'); enterSubView(); open = { ...c, title, other }; draw(true); }, c.messages[0]?.created_at) };
    if (open?.id === c.id) item.node.classList.add('sel');
    return item;
  }));
  const chatList = h('div', { className: 'chat-list' }), tabs = h('div', { className: 'tabs' });
  const show = () => {
    chatList.replaceChildren(...items.filter(i => tab === 'all' || i.type === tab).map(i => i.node));
    tabs.replaceChildren(...[['all', tr('Все')], ['direct', tr('Личные')], ['group', tr('Группы')], ['channel', tr('Каналы')]].map(([k, title]) => btn([title, h('em', {}, String(items.filter(i => k === 'all' || i.type === k).length))], () => { tab = k; show(); }, k === tab ? 'act' : '')));
  };
  show();
  const q = h('input', { placeholder: tr('Поиск'), type: 'search' }), found = h('div', { className: 'chat-list' });
  q.oninput = async () => { const s = q.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); if (!s) return found.replaceChildren();
    const r = ok(await db.from('profiles').select().ilike('username', s + '%').limit(10));
    if (s !== q.value.toLowerCase().replace(/[^a-z0-9_]/g, '')) return;
    found.replaceChildren(...r.map(p => row(p, p.name || p.username, '@' + p.username, () => { enterSubView(); viewProfile(p); }))); };
  const pencil = btn('✏️', () => { const close = sheet(btn('👥 ' + tr('Новая группа'), () => { close(); create('group'); }), btn('📢 ' + tr('Новый канал'), () => { close(); create('channel'); }), btn(tr('Отмена'), () => close())); }, 'fab');
  const menu = btn('☰', () => { const close = sheet(...[['⚙️ ', tr('Настройки'), () => { enterSubView(); settings(); }], ['👥 ', tr('Новая группа'), () => create('group')], ['📢 ', tr('Новый канал'), () => create('channel')]].map(([i, t, run]) => btn(i + t, () => { close(); run(); }, 'item'))); }, 'back-button');
  screen([menu, h('b', {}, 'Круг')], [q, tabs, found, chatList, !chats.length && h('p', { className: 'empty-chats' }, tr('Найди человека по юзернейму, чтобы начать разговор.'))], h('div', { className: 'bottom' }, pencil), true);
}
async function makeChat(type, title, others) {
  const chat = ok(await db.from('chats').insert({ type, title }).select().single());
  const key = await crypto.subtle.generateKey(AES, true, ['encrypt', 'decrypt']);
  try { for (const p of [me, ...others]) await addMember(chat.id, key, p); } catch (e) { await db.from('chats').delete().eq('id', chat.id); throw e; }
}
async function direct(p) {
  const all = ok(await db.from('chats').select('*, members(user_id)').eq('type', 'direct'));
  if (!all.some(c => c.members.some(m => m.user_id === p.id))) await makeChat('direct', null, [p]);
  list();
}
async function create(type) {
  const title = h('input', { className: 'modal-input', placeholder: type === 'channel' ? 'Например, Новости' : 'Например, Друзья', maxLength: 40, required: true });
  const backdrop = h('div', { className: 'modal-backdrop', onclick: e => { if (e.target === backdrop) backdrop.remove(); } });
  const form = h('form', { className: 'create-dialog', onsubmit: async e => { e.preventDefault(); const value = title.value.trim(); if (!value) return; form.querySelector('button[type=submit]').disabled = true; await makeChat(type, value, []); list(); } },
    h('span', { className: 'dialog-icon' }, type === 'channel' ? '▤' : '✦'), h('h2', {}, type === 'channel' ? tr('Новый канал') : tr('Новая группа')),
    h('p', {}, type === 'channel' ? 'Делись новостями и важными сообщениями.' : 'Создай пространство для общего разговора.'),
    h('label', { className: 'profile-field' }, h('span', {}, 'Название'), title),
    h('div', { className: 'dialog-actions' }, btn(tr('Отмена'), () => backdrop.remove(), 'q'), h('button', { type: 'submit' }, type === 'channel' ? 'Создать канал' : 'Создать группу')));
  backdrop.append(form); app.append(backdrop); title.focus();
}
async function invite() {
  const u = await ask(tr('Добавить участника'), { input: tr('Юзернейм'), yes: tr('Добавить') }); if (!u) return;
  const p = ok(await db.from('profiles').select().eq('username', u.replace('@', '').toLowerCase()).maybeSingle()); if (!p) return toast('Не найден');
  await addMember(open.id, await chatKey(open.members.find(m => m.user_id === me.id)), p); toast('Добавлен');
}

// --- вложения и ссылки ---
const linkify = t => t.split(/(https?:\/\/[^\s]+)/).map((part, i) => i % 2 ? h('a', { href: part, target: '_blank', rel: 'noopener noreferrer', onclick: e => e.stopPropagation() }, part) : part);
async function sendFile(chat, key, file) {
  if (file.size > 10 * 1024 * 1024) return toast(tr('Файл больше 10 МБ'));
  const iv = rnd(), path = chat + '/' + crypto.randomUUID();
  const packed = await new Blob([JSON.stringify({ name: file.name, type: file.type }) + '\n', file]).arrayBuffer();
  ok(await db.storage.from('media').upload(path, new Blob([await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, packed)]), { contentType: 'application/octet-stream' }));
  ok(await db.from('messages').insert({ chat_id: chat, kind: 'file', iv: b64(iv), body: path })); if (open?.id === chat) draw();
}
function attach(chat, key) {
  const pick = accept => { close(); const f = document.createElement('input'); f.type = 'file'; f.multiple = true; f.accept = accept; f.onchange = async () => { for (const x of f.files) await sendFile(chat, key, x); }; f.click(); };
  const close = sheet(...[['🖼 ', tr('Фото или видео'), 'image/*,video/*'], ['📄 ', tr('Документ'), ''], ['🎵 ', tr('Музыка'), 'audio/*']].map(([i, t, a]) => btn(i + t, () => pick(a), 'item')));
  document.querySelector('.modal-backdrop').classList.add('clip-menu');
}
function fileView(buf, id) {
  const bytes = new Uint8Array(buf), cut = bytes.indexOf(10), meta = JSON.parse(new TextDecoder().decode(bytes.slice(0, cut)));
  const safe = /^(image\/(png|jpe?g|gif|webp)|audio\/|video\/)/.test(meta.type), type = safe ? meta.type : 'application/octet-stream';
  const src = media[id] ||= URL.createObjectURL(new Blob([bytes.slice(cut + 1)], { type }));
  const link = h('a', { href: src, download: meta.name, onclick: e => e.stopPropagation() }, '📎 ' + meta.name);
  if (type.startsWith('image/')) return h('div', {}, h('img', { className: 'photo', src, alt: meta.name }), link);
  if (type.startsWith('audio/')) return h('div', {}, player('voice', src, '', id), link);
  if (type.startsWith('video/')) return h('div', {}, h('video', { className: 'clip', src, controls: true, playsInline: true }), link);
  return link;
}

// --- чат ---
let box, rec, nodes = new Map(), shown;
async function draw(fresh) {
  const c = open, n = ++seq, mine = c.members.find(m => m.user_id === me.id), key = await chatKey(mine);
  const admin = c.owner === me.id || mine.role === 'admin';
  const rows = ok(await db.from('messages').select('*, profiles!messages_sender_fkey(*), reactions(*)').eq('chat_id', c.id).order('created_at', { ascending: false }).limit(60)).reverse();
  if (shown !== c.id) { nodes = new Map(); shown = c.id; }
  const items = await Promise.all(rows.map(async m => {
    const sig = m.reactions.map(r => r.user_id + r.emoji).sort().join(), old = nodes.get(m.id);
    if (old?.sig === sig) return old.node;
    const r = await content(m, key), counts = {}; m.reactions.forEach(x => counts[x.emoji] = (counts[x.emoji] || 0) + 1);
    const who = c.type === 'group' && m.sender !== me.id && h('b', { onclick: e => { e.stopPropagation(); enterSubView(); viewProfile(m.profiles); } }, av(m.profiles), m.profiles.name || m.profiles.username);
    const node = h('div', { className: 'msg' + (m.sender === me.id ? ' me' : '') + (m.kind === 'circle' ? ' round' : '') + (selected === m.id ? ' sel' : '') }, who, r.node,
      h('small', {}, Object.entries(counts).map(([e, k]) => e + (k > 1 ? k : '')).join(' ') + ' ' + hm(m.created_at)));
    node.info = { m, canDelete: m.sender === me.id || admin };
    selectable(node, () => select(node, m, r.plain ?? null, m.sender === me.id || admin));
    nodes.set(m.id, { sig, node }); return node;
  }));
  if (n !== seq || open !== c) return;
  if (!fresh && box?.isConnected) {
    // меняем только то, что изменилось: без мигания и остановки плееров
    const bottom = box.scrollHeight - box.scrollTop - box.clientHeight < 150, keep = new Set(items);
    [...box.children].forEach(x => keep.has(x) || x.remove());
    items.forEach((x, i) => box.children[i] !== x && box.insertBefore(x, box.children[i] || null));
    if (bottom) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    return;
  }
  const text = h('input', { placeholder: tr('Сообщение') });
  const send = async () => { const t = text.value.trim(); if (!t) return; text.value = ''; const iv = rnd();
    const res = await db.from('messages').insert({ chat_id: c.id, kind: 'text', iv: b64(iv), body: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(t.slice(0, 4000)))) });
    if (res.error) text.value = t; ok(res); draw(); };
  text.onkeydown = e => { if (e.key === 'Enter') send(); };
  const canPost = c.type !== 'channel' || admin;
  const smile = btn('☺', () => { const close = sheet(h('div', { className: 'emojis' }, [...'😀😂🥲😊😍😘😎🤔😴😭😡👍👎👏🙏🔥🎉💔💯👀🤝✨'].map(e => btn(e, () => { close(); text.value += e; text.focus(); })))); });
  const down = btn('↓', () => box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }), 'down'); down.hidden = true;
  const info = () => { enterSubView(); if (c.type === 'direct') viewProfile(c.other); else chatInfo(c); };
  const face = av(c.other || { name: c.title }); face.onclick = info;
  const find = btn('🔍', async () => { const s = await ask(tr('Поиск'), { input: tr('Сообщение') }); if (s == null) return; [...box.children].forEach(x => x.hidden = !x.textContent.toLowerCase().includes(s.toLowerCase())); }, 'back-button');
  const more = btn('⋮', () => { const close = sheet(btn(c.type === 'direct' || c.owner === me.id ? tr('Удалить чат') : tr('Покинуть чат'), () => { close(); removeChat(c); }, 'item danger')); }, 'back-button');
  screen([btn('‹', backToList, 'back-button nav'), face, h('b', { onclick: info }, c.title, h('small', {}, c.other ? '@' + c.other.username : c.type === 'channel' ? tr('Каналы') : tr('Группы'))), find, more],
    items, canPost ? h('footer', {}, icon('<path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>', tr('Файл'), () => attach(c.id, key)), text, smile,
      icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', tr('Голосовое'), () => record('voice', key), 'rec mic'),
      icon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/>', tr('Кружок'), () => record('circle', key), 'rec'),
      icon('<path d="M12 19V5M6 11l6-6 6 6"/>', tr('Отправить'), send, 'send'), down) : null);
  box = app.querySelector('main'); box.scrollTop = box.scrollHeight;
  box.onscroll = () => down.hidden = box.scrollHeight - box.scrollTop - box.clientHeight < 200;
}
// запись: пауза, просмотр, отправка
async function record(kind, key) {
  if (rec) return;
  const chat = open.id, stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: kind === 'circle' && { facingMode: 'user', width: 480, height: 480 } });
  const r = new MediaRecorder(stream, { videoBitsPerSecond: 500000, audioBitsPerSecond: 64000 }), parts = [];
  let total = 0, since = Date.now(), blob, then = null;
  const view = h('div', {}), time = h('b', {}, '0:00'), bar = h('div', { className: 'emojis' });
  const length = () => total + (r.state === 'recording' ? Date.now() - since : 0);
  const tick = setInterval(() => { time.textContent = clock(length() / 1000); if (length() > 60000) stop(); }, 250);
  const stop = next => { then = next || then; if (r.state !== 'inactive') { total = length(); r.stop(); } };
  const quit = () => { clearInterval(tick); stream.getTracks().forEach(t => t.stop()); panel.remove(); rec = null; };
  const upload = async () => { quit(); const iv = rnd(), path = chat + '/' + crypto.randomUUID(), data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, await blob.arrayBuffer());
    ok(await db.storage.from('media').upload(path, new Blob([data]), { contentType: 'application/octet-stream' }));
    ok(await db.from('messages').insert({ chat_id: chat, kind, mime: r.mimeType + ';d=' + Math.max(1, Math.round(total / 1000)), iv: b64(iv), body: path })); if (open?.id === chat) draw(); };
  const cancel = () => { then = null; if (r.state !== 'inactive') r.stop(); quit(); };
  const del = () => btn('🗑', cancel, 'danger');
  const pause = btn('⏸', () => { if (r.state === 'recording') { total = length(); r.pause(); pause.textContent = '⏺'; } else { since = Date.now(); r.resume(); pause.textContent = '⏸'; } });
  if (kind === 'circle') view.append(h('video', { className: 'live', srcObject: stream, muted: true, autoplay: true, playsInline: true }));
  bar.append(del(), pause, btn('👁 ' + tr('Просмотр'), () => stop()), btn('➤', () => stop(upload), 'primary'));
  const panel = h('div', { className: 'modal-backdrop' }, h('div', { className: 'sheet recorder' }, view, time, bar));
  r.ondataavailable = e => parts.push(e.data);
  r.onstop = () => { if (!rec) return; clearInterval(tick); stream.getTracks().forEach(t => t.stop()); blob = new Blob(parts, { type: r.mimeType });
    if (then) return then();
    view.replaceChildren(player(kind, URL.createObjectURL(blob), ';d=' + Math.max(1, Math.round(total / 1000)), 'preview'));
    bar.replaceChildren(del(), btn('➤ ' + tr('Отправить'), upload, 'primary')); };
  rec = { cancel }; document.body.append(panel); r.start();
}
start();
