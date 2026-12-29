// Baseball RPS card sign-up form. Shared by every language version of the page.
// The page's <html lang> picks the messages below. Answers keep their English values,
// so every language lands in the same Google Sheet columns.
(function () {
  var TEXT = {
    en: {
      sent: 'Sent', remove: 'Remove', removeLabel: 'Remove {name}',
      chosenOne: '1 photo chosen.', chosenMany: '{n} photos chosen.', noneChosen: 'No photos chosen.',
      notPhoto: '{name} (not a photo)', tooBig: '{name} (over 10 MB)', overLimit: '{name} (the limit is {max} photos)',
      notAdded: ' Not added: {list}. Email those to rps@softbulb.io.', listSep: ', ',
      addPhoto: 'Add at least one photo.',
      notConnected: 'This form isn’t connected yet. Please email rps@softbulb.io instead.',
      sendingBtn: 'Sending…', submitBtn: 'Submit', sendingAnswers: 'Sending your answers…',
      uploading: 'Uploading photo {i} of {n}…', finishing: 'Finishing…',
      receivedOne: 'We received your details and 1 photo.', receivedMany: 'We received your details and {n} photos.',
      failed: 'Your sign-up wasn’t finished. Check your connection and press Submit again, or email rps@softbulb.io.',
      serverError: '', languageLine: ''
    },
    ja: {
      sent: '送信済み', remove: '削除', removeLabel: '{name}を削除',
      chosenOne: '写真を1枚選びました。', chosenMany: '写真を{n}枚選びました。', noneChosen: '写真が選ばれていません。',
      notPhoto: '{name}（写真ではありません）', tooBig: '{name}（10 MBを超えています）', overLimit: '{name}（上限は{max}枚です）',
      notAdded: '追加されなかった写真：{list}。これらは rps@softbulb.io にメールで送ってください。', listSep: '、',
      addPhoto: '写真を1枚以上追加してください。',
      notConnected: 'このフォームはまだ使えません。rps@softbulb.io にメールでお送りください。',
      sendingBtn: '送信中…', submitBtn: '送信', sendingAnswers: '回答を送信しています…',
      uploading: '写真をアップロードしています（{i}/{n}）…', finishing: '仕上げています…',
      receivedOne: '申し込み内容と写真1枚を受け取りました。', receivedMany: '申し込み内容と写真{n}枚を受け取りました。',
      failed: '申し込みは完了していません。接続を確認して、もう一度「送信」を押すか、rps@softbulb.io にメールしてください。',
      serverError: 'サーバーが申し込みを受け付けませんでした。', languageLine: 'Form language: Japanese (ja)'
    },
    ko: {
      sent: '전송됨', remove: '삭제', removeLabel: '{name} 삭제',
      chosenOne: '사진 1장을 선택했어요.', chosenMany: '사진 {n}장을 선택했어요.', noneChosen: '선택한 사진이 없어요.',
      notPhoto: '{name} (사진 파일이 아니에요)', tooBig: '{name} (10MB 초과)', overLimit: '{name} (최대 {max}장까지 올릴 수 있어요)',
      notAdded: ' 추가하지 못한 사진: {list}. 이 사진은 rps@softbulb.io로 메일로 보내 주세요.', listSep: ', ',
      addPhoto: '사진을 1장 이상 추가해 주세요.',
      notConnected: '아직 신청서를 사용할 수 없어요. rps@softbulb.io로 메일을 보내 주세요.',
      sendingBtn: '보내는 중…', submitBtn: '제출', sendingAnswers: '답변을 보내는 중이에요…',
      uploading: '사진 올리는 중… ({i}/{n})', finishing: '마무리하는 중…',
      receivedOne: '신청 내용과 사진 1장을 받았어요.', receivedMany: '신청 내용과 사진 {n}장을 받았어요.',
      failed: '신청이 끝나지 않았어요. 인터넷 연결을 확인하고 ‘제출’을 다시 눌러 주세요. 계속 안 되면 rps@softbulb.io로 메일을 보내 주세요.',
      serverError: '서버에서 신청을 받지 못했어요. ', languageLine: 'Form language: Korean (ko)'
    },
    es: {
      sent: 'Enviada', remove: 'Quitar', removeLabel: 'Quitar {name}',
      chosenOne: '1 foto elegida.', chosenMany: '{n} fotos elegidas.', noneChosen: 'No has elegido ninguna foto.',
      notPhoto: '{name} (no es una foto)', tooBig: '{name} (más de 10 MB)', overLimit: '{name} (el límite es de {max} fotos)',
      notAdded: ' No se agregaron: {list}. Envíalas por correo a rps@softbulb.io.', listSep: ', ',
      addPhoto: 'Agrega al menos una foto.',
      notConnected: 'Este formulario todavía no funciona. Envía tus datos por correo a rps@softbulb.io.',
      sendingBtn: 'Enviando…', submitBtn: 'Enviar', sendingAnswers: 'Enviando tus respuestas…',
      uploading: 'Subiendo foto {i} de {n}…', finishing: 'Terminando…',
      receivedOne: 'Recibimos tus datos y 1 foto.', receivedMany: 'Recibimos tus datos y {n} fotos.',
      failed: 'Tu registro no se completó. Revisa tu conexión y vuelve a presionar «Enviar», o escribe a rps@softbulb.io.',
      serverError: 'El servidor no aceptó el registro. ', languageLine: 'Form language: Spanish (es)'
    },
    'zh-Hant': {
      sent: '已送出', remove: '移除', removeLabel: '移除 {name}',
      chosenOne: '已選擇 1 張照片。', chosenMany: '已選擇 {n} 張照片。', noneChosen: '尚未選擇照片。',
      notPhoto: '{name}（不是照片）', tooBig: '{name}（超過 10 MB）', overLimit: '{name}（最多 {max} 張照片）',
      notAdded: '未加入：{list}。請將這些照片寄到 rps@softbulb.io。', listSep: '、',
      addPhoto: '請至少加入一張照片。',
      notConnected: '此表單目前無法使用。請改寄電子郵件到 rps@softbulb.io。',
      sendingBtn: '傳送中…', submitBtn: '送出', sendingAnswers: '正在傳送你的回答…',
      uploading: '正在上傳照片（{i}/{n}）…', finishing: '即將完成…',
      receivedOne: '我們已收到你的資料和 1 張照片。', receivedMany: '我們已收到你的資料和 {n} 張照片。',
      failed: '報名尚未完成。請檢查網路連線後再按一次「送出」，或寄電子郵件到 rps@softbulb.io。',
      serverError: '伺服器沒有接受這次報名。', languageLine: 'Form language: Traditional Chinese (zh-Hant)'
    }
  };
  var T = TEXT[document.documentElement.lang] || TEXT.en;
  function say(key, values) {
    return T[key].replace(/\{(\w+)\}/g, function (m, k) { return values && values[k] != null ? values[k] : m; });
  }
  function count(key, n) { return say(n === 1 ? key + 'One' : key + 'Many', { n: n }); }

  var form = document.getElementById('signup-form');
  if (!form || !window.fetch || !window.FileReader || !window.FormData) return;
  var MAX_FILES = 30, MAX_BYTES = 10 * 1024 * 1024;
  var EXT_TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', heic: 'image/heic', heif: 'image/heif', webp: 'image/webp', gif: 'image/gif', tif: 'image/tiff', tiff: 'image/tiff' };
  var body = document.getElementById('form-body');
  var input = document.getElementById('photos');
  var drop = document.getElementById('photo-drop');
  var list = document.getElementById('photo-list');
  var photoMsg = document.getElementById('photo-msg');
  var statusEl = document.getElementById('form-status');
  var submitBtn = document.getElementById('submit-btn');
  var files = [];
  var signupId = null;
  // Lets the server recognise a retried request, so a lost reply never saves the sign-up twice.
  var token = window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
  var busy = false;

  function photoType(f) {
    if (/^image\//.test(f.type)) return f.type;
    var m = /\.([a-z0-9]+)$/i.exec(f.name);
    return m ? EXT_TYPES[m[1].toLowerCase()] || '' : '';
  }
  function size(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function setPhotoMsg(text) { photoMsg.textContent = text; }
  function setStatus(text, isError) { statusEl.textContent = text; statusEl.classList.toggle('is-error', !!isError); }

  function render() {
    list.textContent = '';
    files.forEach(function (item, i) {
      var li = document.createElement('li');
      var name = document.createElement('span');
      name.className = 'sb-file-name';
      name.textContent = item.file.name;
      var meta = document.createElement('span');
      meta.className = 'sb-file-size';
      meta.textContent = item.done ? T.sent : size(item.file.size);
      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'sb-file-remove';
      remove.textContent = T.remove;
      remove.setAttribute('aria-label', say('removeLabel', { name: item.file.name }));
      remove.hidden = item.done;
      remove.addEventListener('click', function () {
        files.splice(i, 1);
        render();
        setPhotoMsg(files.length ? count('chosen', files.length) : T.noneChosen);
        input.focus();
      });
      li.appendChild(name); li.appendChild(meta); li.appendChild(remove);
      list.appendChild(li);
    });
    list.hidden = !files.length;
  }

  function addFiles(chosen) {
    var skipped = [];
    Array.prototype.forEach.call(chosen, function (f) {
      if (!photoType(f)) skipped.push(say('notPhoto', { name: f.name }));
      else if (f.size > MAX_BYTES) skipped.push(say('tooBig', { name: f.name }));
      else if (files.some(function (x) { return x.file.name === f.name && x.file.size === f.size; })) return;
      else if (files.length >= MAX_FILES) skipped.push(say('overLimit', { name: f.name, max: MAX_FILES }));
      else files.push({ file: f, done: false });
    });
    render();
    var text = count('chosen', files.length);
    if (skipped.length) text += say('notAdded', { list: skipped.join(T.listSep) });
    setPhotoMsg(text);
    photoMsg.classList.toggle('is-error', skipped.length > 0);
  }

  input.addEventListener('change', function () { addFiles(input.files); input.value = ''; });
  ['dragenter', 'dragover'].forEach(function (t) {
    drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add('is-over'); });
  });
  ['dragleave', 'drop'].forEach(function (t) {
    drop.addEventListener(t, function () { drop.classList.remove('is-over'); });
  });
  drop.addEventListener('drop', function (e) {
    e.preventDefault();
    if (!busy && e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
  });
  // Stop a photo dropped beside the box from opening in the browser and losing the form.
  window.addEventListener('dragover', function (e) { e.preventDefault(); });
  window.addEventListener('drop', function (e) { e.preventDefault(); });

  // A person without a league can leave the team empty; a league or team still has to name itself.
  var team = document.getElementById('f-team');
  Array.prototype.forEach.call(form.querySelectorAll('input[name=signupType]'), function (r) {
    r.addEventListener('change', function () { team.required = /^A league/.test(r.value); });
  });

  function answers() {
    var fd = new FormData(form);
    var items = document.querySelectorAll('#agreement li');
    // The agreement exactly as this person saw it, in their language, headed by that language's name.
    var agreement = (T.languageLine ? T.languageLine + '\n' : '') + document.querySelector('#agreement .sb-agreement-lead').textContent.trim();
    Array.prototype.forEach.call(items, function (li, i) { agreement += '\n' + (i + 1) + '. ' + li.textContent.trim(); });
    return {
      signupType: fd.get('signupType') || '', fullName: fd.get('fullName') || '', email: fd.get('email') || '',
      leagueTeam: (fd.get('leagueTeam') || '').trim() || 'None (signed up alone)', location: fd.get('location') || '', link: fd.get('link') || '',
      people: fd.get('people') || '', stats: fd.get('stats') || '', photographer: fd.get('photographer') || '',
      agreed: fd.get('agree') === 'yes', signature: fd.get('signature') || '',
      agreementText: agreement, website: fd.get('website') || ''
    };
  }

  function readBase64(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(String(r.result).split(',')[1] || ''); };
      r.onerror = function () { reject(new Error('Could not read ' + file.name + '.')); };
      r.readAsDataURL(file);
    });
  }

  function send(payload, tries) {
    tries = tries || 2;
    return fetch(form.getAttribute('data-endpoint'), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow'
    }).then(function (res) { return res.json(); }).then(function (data) {
      if (!data || !data.ok) { var err = new Error((data && data.error) || 'The sign-up was not saved.'); err.fromServer = true; throw err; }
      return data;
    }).catch(function (err) {
      if (!err.fromServer && tries > 1) return send(payload, tries - 1);
      throw err;
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    setStatus('');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (!files.length) {
      setPhotoMsg(T.addPhoto);
      photoMsg.classList.add('is-error');
      document.getElementById('photo-field').scrollIntoView({ block: 'center' });
      input.focus();
      return;
    }
    if (!form.getAttribute('data-endpoint')) { setStatus(T.notConnected, true); return; }
    var data = answers();
    data.action = 'start';
    data.token = token;
    data.photoCount = files.length;
    busy = true;
    body.disabled = true;
    submitBtn.textContent = T.sendingBtn;
    var step = signupId ? Promise.resolve({ id: signupId }) : (setStatus(T.sendingAnswers), send(data));
    step.then(function (res) {
      signupId = res.id;
      var chain = Promise.resolve();
      files.forEach(function (item, i) {
        chain = chain.then(function () {
          if (item.done) return;
          setStatus(say('uploading', { i: i + 1, n: files.length }));
          return readBase64(item.file).then(function (b64) {
            return send({ action: 'photo', id: signupId, index: i + 1, name: item.file.name, type: photoType(item.file), data: b64 });
          }).then(function () { item.done = true; render(); });
        });
      });
      return chain;
    }).then(function () {
      setStatus(T.finishing);
      return send({ action: 'finish', id: signupId });
    }).then(function (res) {
      var n = res.photos || files.length;
      form.hidden = true;
      document.querySelector('.signup-help').hidden = true;
      document.getElementById('done-count').textContent = count('received', n);
      var done = document.getElementById('signup-done');
      // Next step after signing up: the same test buttons (or store buttons, see ../release.js), moved in here.
      var game = document.querySelector('.signup-game');
      var testers = game && game.querySelector('.tester-now');
      if (testers) { document.getElementById('done-count').after(testers); game.hidden = true; }
      done.hidden = false;
      done.focus();
      done.scrollIntoView({ block: 'start' });
    }).catch(function (err) {
      // The server explains problems in English; other languages show their own short line instead.
      var why = err && err.fromServer ? T.serverError || err.message + ' ' : '';
      setStatus(why + T.failed, true);
    }).then(function () {
      busy = false;
      body.disabled = false;
      submitBtn.textContent = T.submitBtn;
    });
  });
})();
