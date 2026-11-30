/* 어머니 폰 연습 — 메뉴, 연습 진행, 칭찬, 카톡·문자 놀이, 퀴즈 연결, 기록 */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var app = $("#app");
  var M = window.MISSIONS || [];
  var P = window.Phone;

  // ===== 기록 (localStorage 없어도 동작) =====
  var KEY = "phone-practice-v1";
  var prog = { done: {}, days: {}, streak: 0, last: null, stars: 0, voice: true };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || "null"); if (saved) for (var k in saved) prog[k] = saved[k]; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) {} }

  function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function today() { var k = dayKey(); if (!prog.days[k]) prog.days[k] = { m: [], quiz: false, vs: false }; return prog.days[k]; }
  function touchStreak() {
    var t = dayKey();
    if (prog.last === t) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    prog.streak = prog.last === dayKey(y) ? prog.streak + 1 : 1;
    prog.last = t;
  }
  function record(kind, id) {
    var d = today();
    if (kind === "m") { if (d.m.indexOf(id) < 0) d.m.push(id); prog.done[id] = (prog.done[id] || 0) + 1; }
    if (kind === "quiz") d.quiz = true;
    if (kind === "vs") d.vs = true;
    prog.stars += 1;
    touchStreak();
    save();
  }
  function streakNow() {
    var y = new Date(); y.setDate(y.getDate() - 1);
    return (prog.last === dayKey() || prog.last === dayKey(y)) ? prog.streak : 0;
  }

  // 오늘의 미션 3개: 날짜로 섞어서 고름 (날마다 바뀜)
  function seeded(seed) { return function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; }
  function todaysMissions() {
    var d = new Date(), r = seeded(d.getFullYear() * 1000 + d.getMonth() * 40 + d.getDate());
    var ids = M.map(function (m) { return m.id; });
    for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = ids[i]; ids[i] = ids[j]; ids[j] = t; }
    // 한 번도 안 해 본 것을 먼저
    ids.sort(function (a, b) { return (prog.done[a] ? 1 : 0) - (prog.done[b] ? 1 : 0); });
    return ids.slice(0, 3).map(byId);
  }
  function byId(id) { for (var i = 0; i < M.length; i++) if (M[i].id === id) return M[i]; return null; }

  // ===== 소리로 읽어 주기 =====
  var koVoice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return;
    var vs = speechSynthesis.getVoices() || [];
    for (var i = 0; i < vs.length; i++) if (/^ko/i.test(vs[i].lang)) { koVoice = vs[i]; break; }
  }
  if (window.speechSynthesis) { pickVoice(); try { speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {} }
  function plain(html) {
    var d = document.createElement("div"); d.innerHTML = html;
    return (d.textContent || "").replace(/[▢|｜＜<>＋()（）▶]/g, " ").replace(/\s+/g, " ").trim();
  }
  function speak(html, force) {
    if (!window.speechSynthesis || (!prog.voice && !force)) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(plain(html));
      u.lang = "ko-KR"; u.rate = 0.88; if (koVoice) u.voice = koVoice;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function stopSpeak() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }

  // ===== 화면 이동 (주소 # 로, 폰의 뒤로 단추도 됨) =====
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  window.addEventListener("hashchange", route);

  function route() {
    stopSpeak();
    cur = null;
    var h = location.hash.replace(/^#\/?/, "").split("/");
    window.scrollTo(0, 0);
    if (h[0] === "m" && byId(h[1])) return startMission(byId(h[1]), h[2] === "daily");
    if (h[0] === "list") return showList();
    if (h[0] === "vs") return showVs(h[1] === "daily");
    if (h[0] === "quiz") return showQuiz(h[1] === "daily");
    showHome();
  }

  // ===== 홈 화면에 설치 (앱처럼) =====
  var installEvt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); installEvt = e;
    if (!location.hash || location.hash === "#/") showHome();
  });
  window.addEventListener("appinstalled", function () { installEvt = null; if (!location.hash || location.hash === "#/") showHome(); });
  function isInstalled() {
    try { return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch (e) { return false; }
  }
  function installBox() {
    if (isInstalled()) return "";
    if (installEvt) return '<div class="section-title">휴대폰에 놓기</div>' +
      '<button class="big-btn primary" id="installBtn"><span class="ico">📲</span><span>홈 화면에 설치하기<span class="sub">다음부터 바탕화면 그림을 눌러 바로 열어요</span></span></button>';
    return '<div class="section-title">휴대폰에 놓기</div><div class="install-help">' +
      '<b>📲 홈 화면에 설치하는 법</b><br>' +
      '<b>크롬</b>: 오른쪽 위 <b>점 세 개(⋮)</b> → <b>홈 화면에 추가</b> → <b>설치</b><br>' +
      '<b>삼성 인터넷</b>: 아래쪽 <b>줄 세 개(≡)</b> → <b>현재 페이지 추가</b> → <b>홈 화면</b><br>' +
      '그러면 바탕화면에 <b>폰 연습</b> 그림이 생겨요.</div>';
  }

  // ===== 첫 화면 =====
  function showHome() {
    var d = today(), list = todaysMissions();
    var allDone = list.every(function (m) { return d.m.indexOf(m.id) >= 0; }) && d.quiz;
    var now = new Date();
    var h = '<div class="page">' +
      '<div class="hello">오늘도 반가워요 🌷</div><div class="note">' + (now.getMonth() + 1) + "월 " + now.getDate() + "일 " + "일월화수목금토"[now.getDay()] + "요일</div>" +
      '<div class="streak-box"><span class="chip">🔥 연속 ' + streakNow() + '일째</span><span class="chip">⭐ 별 ' + prog.stars + "개</span></div>" +
      '<div class="section-title">오늘의 놀이</div><div class="note">하나씩 눌러서 해 보세요. 다 하면 도장을 찍어 드려요.</div>';
    list.forEach(function (m) {
      var ok = d.m.indexOf(m.id) >= 0;
      h += '<button class="big-btn' + (ok ? " done" : "") + '" data-go="#/m/' + m.id + '/daily"><span class="ico">' + m.icon + "</span><span>" + m.title + '<span class="sub">' + m.sub + '</span></span><span class="check">' + (ok ? "✅" : "") + "</span></button>";
    });
    h += '<button class="big-btn' + (d.quiz ? " done" : "") + '" data-go="#/quiz/daily"><span class="ico">📝</span><span>낱말 퀴즈 5문제<span class="sub">폰에서 쓰는 말 맞히기</span></span><span class="check">' + (d.quiz ? "✅" : "") + "</span></button>";
    if (allDone) h += '<div style="text-align:center"><div class="stamp">참 잘했어요</div><div class="note">오늘 놀이를 다 하셨어요! 내일 또 만나요.</div></div>';
    h += '<div class="section-title">더 해 보기</div>' +
      '<button class="big-btn primary" data-go="#/list"><span class="ico">📱</span><span>모든 연습 보기<span class="sub">전화·문자·카톡·사진 …</span></span></button>' +
      '<button class="big-btn" data-go="#/vs"><span class="ico">🤔</span><span>카톡일까? 문자일까?<span class="sub">둘을 구별하는 놀이</span></span>' + (d.vs ? '<span class="check">✅</span>' : "") + "</button>" +
      '<button class="big-btn" data-go="#/quiz"><span class="ico">📝</span><span>폰 낱말 퀴즈<span class="sub">로그인·캡처 같은 말 익히기</span></span></button>' +
      '<button class="big-btn" id="voiceBtn"><span class="ico">' + (prog.voice ? "🔊" : "🔇") + "</span><span>말로 안내하기: " + (prog.voice ? "켜짐" : "꺼짐") + '<span class="sub">누르면 ' + (prog.voice ? "꺼져요" : "켜져요") + "</span></span></button>" +
      installBox() +
      '<p class="note">※ 이 화면은 연습용 가짜 폰이에요. 아무거나 눌러도 진짜 폰에는 아무 일도 생기지 않아요.</p></div>';
    app.innerHTML = h;
    var ib = $("#installBtn");
    if (ib) ib.onclick = function () {
      if (!installEvt) return;
      installEvt.prompt();
      installEvt.userChoice.then(function () { installEvt = null; showHome(); }, function () {});
    };
    $("#voiceBtn").onclick = function () { prog.voice = !prog.voice; save(); showHome(); if (prog.voice) speak("말로 안내해 드릴게요.", true); };
  }

  function showList() {
    var h = '<div class="page"><div class="top-bar"><button class="back-btn" data-go="#/">← 처음</button><h2>모든 연습</h2></div>' +
      '<div class="note">위에서부터 차례로 해 보시면 좋아요.</div>';
    M.forEach(function (m) {
      var n = prog.done[m.id] || 0;
      h += '<button class="big-btn' + (n ? " done" : "") + '" data-go="#/m/' + m.id + '"><span class="ico">' + m.icon + "</span><span>" + m.title + '<span class="sub">' + m.sub + "</span></span>" + (n ? '<span class="check" style="font-size:20px">✅ ' + n + "번</span>" : "") + "</button>";
    });
    app.innerHTML = h + "</div>";
  }

  app.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]");
    if (b) { e.preventDefault(); go(b.getAttribute("data-go")); }
  });

  // ===== 연습 진행 =====
  var cur = null;
  var GENTLE = [
    "괜찮아요! <b>주황색으로 반짝이는 곳</b>을 눌러 보세요.",
    "거기가 아니에요. 손가락 👆 이 가리키는 곳을 눌러 보세요.",
    "천천히 하셔도 돼요. 반짝이는 테두리를 찾아보세요."
  ];

  function startMission(m, daily) {
    cur = { m: m, i: 0, st: {}, daily: daily, busy: false, wrong: 0 };
    app.innerHTML = '<div class="practice">' +
      '<div class="guide" id="guide"><div class="guide-head"><span class="step-no" id="stepNo"></span><span>' + m.icon + " " + m.title + '</span><span class="spacer"></span></div>' +
      '<div class="guide-text" id="gText"></div><div class="guide-tip" id="gTip"></div><div class="guide-msg" id="gMsg"></div>' +
      '<button class="big-btn primary hidden" id="bNext" style="justify-content:center;min-height:64px;margin:6px 0">다음 ▶</button>' +
      '<div class="guide-btns"><button class="small-btn" id="bSay">🔊 다시 듣기</button><span class="spacer" style="flex:1"></span><button class="small-btn" id="bQuit">그만하기</button></div></div>' +
      '<div class="phone-wrap"><div id="host" style="position:relative"></div></div></div>';
    $("#bSay").onclick = function () { speak(stepOf().say, true); };
    $("#bQuit").onclick = function () { go(cur && cur.daily ? "#/" : "#/list"); };
    $("#bNext").onclick = function () { if (cur && !cur.busy) success(); };
    var host = $("#host");
    host.addEventListener("click", onTap);
    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", function () { down = null; });
    enterStep();
  }
  function stepOf() { return cur.m.steps[cur.i]; }

  function enterStep() {
    var s = stepOf(), st = cur.st;
    st.toast = null;
    if (s.before) s.before(st);
    if (s.set) for (var k in s.set) st[k] = s.set[k];
    if (s.type === "type" && st[s.into] == null) st[s.into] = "";
    cur.count = 0; cur.wrong = 0; cur.held = null; cur.tries = 0;
    $("#stepNo").textContent = (cur.i + 1) + " / " + cur.m.steps.length + " 단계";
    $("#gText").innerHTML = s.say;
    $("#gTip").innerHTML = s.tip ? "💡 " + s.tip : "";
    $("#gTip").classList.toggle("hidden", !s.tip);
    setMsg("");
    $("#bNext").classList.toggle("hidden", s.type !== "info");
    $("#bNext").textContent = cur.i === cur.m.steps.length - 1 ? "다 했어요 ▶" : "다음 ▶";
    drawPhone(true);
    speak(s.say);
  }

  function setMsg(html, ok) { var g = $("#gMsg"); g.innerHTML = html; g.className = "guide-msg" + (ok ? " ok" : ""); }

  function targetIds() {
    var s = stepOf();
    if (s.type === "info") return [];
    if (s.type === "type") { var typed = cur.st[s.into] || ""; return ["k-" + s.keys.charAt(typed.length)]; }
    return [].concat(s.t);
  }

  function drawPhone(hint) {
    var s = stepOf(), host = $("#host");
    host.innerHTML = P.frame(P.render(s.scr, cur.st));
    fitPhone(host.firstChild);
    if (!hint) return;
    var tgs = targetIds();
    tgs.forEach(function (id, n) {
      var el = host.querySelector('[data-t="' + id + '"]');
      if (!el) return;
      el.classList.add("glow");
      if (n > 0 && s.type === "combo") return;
      var hr = host.getBoundingClientRect(), r = el.getBoundingClientRect();
      var f = document.createElement("div");
      f.className = "finger";
      var side = id.indexOf("hw-") === 0;
      if (side) {
        f.textContent = "👈";
        f.style.left = (r.right - hr.left + 8) + "px";
        f.style.top = (r.top - hr.top + r.height / 2 - 26) + "px";
        if (s.type === "combo") f.style.top = (r.top - hr.top - 30) + "px";
      } else {
        f.textContent = "👆";
        var x = r.left - hr.left + r.width / 2 - 18, y = r.top - hr.top + r.height / 2 + 4;
        if (s.type === "swipe") {
          f.className += { right: " swipe-r", down: " swipe-d", up: " swipe-u", h: " swipe-l" }[s.dir] || "";
          if (s.dir === "h") { x = r.left - hr.left + r.width * 0.45; y = r.top - hr.top + r.height * 0.4; }
          if (s.dir === "down") { y = r.top - hr.top + 2; }
        }
        // 너무 아래면 위로 올려 보이게
        if (y > hr.height - 50) y = r.top - hr.top - 46;
        f.style.left = x + "px"; f.style.top = y + "px";
      }
      host.appendChild(f);
    });
  }

  // 안내 상자 아래 남은 높이에 폰이 다 들어오게 크기 맞추기
  function fitPhone(ph) {
    var g = $("#guide"); if (!g || !ph) return;
    var avail = window.innerHeight - g.getBoundingClientRect().height - 36;
    var w = Math.max(285, Math.min(340, window.innerWidth * 0.86, avail / 2.06));
    ph.style.width = w + "px";
  }

  function tid(e) { var el = e.target.closest("[data-t]"); return el ? el.getAttribute("data-t") : null; }

  var down = null, suppress = 0;
  function onDown(e) { if (!cur) return; down = { x: e.clientX, y: e.clientY, id: tid(e) }; }
  function onUp(e) {
    if (!cur || !down || cur.busy) { down = null; return; }
    var s = stepOf(), dx = e.clientX - down.x, dy = e.clientY - down.y, id = down.id;
    down = null;
    if (s.type !== "swipe" || id !== s.t) return;
    var ok = (s.dir === "right" && dx > 35) || (s.dir === "down" && dy > 35) || (s.dir === "up" && dy < -35) || (s.dir === "h" && Math.abs(dx) > 35);
    if (ok) { suppress = Date.now(); success(); }
  }

  function onTap(e) {
    if (!cur || cur.busy) return;
    if (Date.now() - suppress < 400) return;
    var s = stepOf(), id = tid(e);
    if (s.type === "info") { setMsg("화면 위쪽의 <b>다음 ▶</b> 단추를 누르세요."); return; }

    if (s.type === "type") {
      if (!id || id.indexOf("k-") !== 0) return wrong();
      var typed = cur.st[s.into] || "", need = s.keys.charAt(typed.length);
      if (id === "k-" + need) {
        cur.st[s.into] = typed + need;
        if (cur.st[s.into].length >= s.keys.length) return success();
        setMsg("잘하고 있어요! 다음 숫자는 <b>" + s.keys.charAt(typed.length + 1) + "</b>", true);
        drawPhone(true);
      } else if (id === "k-del") {
        setMsg("지울 필요 없어요. <b>" + need + "</b>를 눌러요.");
      } else {
        setMsg("지금은 <b>" + need + "</b>를 누를 차례예요. 반짝이는 숫자를 눌러요.");
        speak(need + " 를 누를 차례예요");
      }
      return;
    }

    if (s.type === "combo") {
      if (s.t.indexOf(id) < 0) return wrong();
      var now = Date.now();
      if (cur.held && cur.held.id !== id && now - cur.held.at < 2000) return success();
      cur.held = { id: id, at: now };
      var btn = $("#host").querySelector('[data-t="' + id + '"]');
      if (btn) { btn.classList.add("held"); setTimeout(function () { if (btn) btn.classList.remove("held"); }, 2000); }
      setMsg("좋아요! 바로 <b>다른 단추</b>도 눌러요!", true);
      return;
    }

    if (s.type === "swipe") {
      if (id !== s.t) return wrong();
      cur.tries++;
      if (cur.tries >= 2) { setMsg("잘하셨어요. 진짜 폰에서는 <b>누른 채 밀어야</b> 해요.", true); return success(); }
      var how = { right: "오른쪽으로", down: "아래로", up: "위로", h: "옆으로" }[s.dir];
      setMsg("톡 누르지 말고, 누른 채로 <b>" + how + " 쭉</b> 밀어 보세요.");
      speak("누른 채로 " + how + " 밀어 보세요");
      return;
    }

    if (id !== s.t) return wrong();
    success();
  }

  function wrong() {
    cur.wrong++;
    var msg = GENTLE[(cur.wrong - 1) % GENTLE.length];
    setMsg(msg);
    var g = $("#guide"); g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake");
    speak(cur.wrong % 2 ? msg : stepOf().say);
  }

  function success() {
    var s = stepOf(), st = cur.st;
    if (s.after) s.after(st);
    cur.count++;
    if (s.times && cur.count < s.times) {
      setMsg("좋아요! " + (s.times - cur.count) + "번 더 눌러요.", true);
      drawPhone(true);
      return;
    }
    cur.busy = true;
    if (s.type !== "info") setMsg("👍 잘하셨어요!", true);
    drawPhone(false);
    setTimeout(function () {
      if (!cur) return;
      cur.busy = false;
      if (cur.i < cur.m.steps.length - 1) { cur.i++; enterStep(); }
      else finishMission();
    }, s.type === "info" ? 50 : (s.wait || 650));
  }

  var PRAISE = ["참 잘하셨어요!", "최고예요!", "와, 금방 배우시네요!", "이제 혼자서도 할 수 있어요!", "박수 짝짝짝!"];
  function finishMission() {
    var m = cur.m, daily = cur.daily;
    record("m", m.id);
    cur = null;
    showPraise(m.icon + " " + m.title, daily, "#/m/" + m.id + (daily ? "/daily" : ""));
  }

  function showPraise(what, daily, again) {
    var d = today(), left = todaysMissions().filter(function (m) { return d.m.indexOf(m.id) < 0; }).length + (d.quiz ? 0 : 1);
    var p = PRAISE[Math.floor(Math.random() * PRAISE.length)];
    var stars = Math.min(5, d.m.length + (d.quiz ? 1 : 0) + (d.vs ? 1 : 0));
    var h = '<div class="page praise"><div class="big">🎉</div><h2>' + p + "</h2><p>" + what + " 연습을 끝냈어요.</p>" +
      '<div class="stars-row">' + "⭐".repeat(Math.max(1, stars)) + "</div>" +
      (left === 0 ? '<div class="stamp">참 잘했어요</div><p>오늘의 놀이를 모두 마쳤어요!<br>🔥 ' + streakNow() + "일째 이어서 하고 계세요.</p>" :
        (daily ? "<p>오늘의 놀이가 " + left + "개 남았어요.</p>" : "")) +
      '<button class="big-btn primary" data-go="#/"><span class="ico">🏠</span><span>처음 화면으로</span></button>' +
      '<button class="big-btn" data-go="' + again + '"><span class="ico">🔁</span><span>한 번 더 해 보기</span></button>' +
      '<button class="big-btn" data-go="#/list"><span class="ico">📱</span><span>다른 연습 보기</span></button></div>';
    app.innerHTML = h;
    speak(p + (left === 0 ? " 오늘의 놀이를 모두 마쳤어요. 도장 꾹!" : ""));
    if (location.hash !== "#/done") history.replaceState(null, "", "#/done");
  }

  // ===== 카톡일까? 문자일까? =====
  function mini(scr, st) {
    return '<div class="single-phone" style="pointer-events:none">' + P.frame(P.render(scr, st), { noHw: true, noNav: true }) + "</div>";
  }
  var SMS_ST = { to: "아들", toNum: "01012345678", msgs: [{ me: false, text: "엄마 저녁 드셨어요?" }, { me: true, text: "응 먹었다" }] };
  var KK_ST = { kkWho: "딸", kmsgs: [{ me: false, text: "엄마 뭐 하세요?" }, { me: true, text: "보고 싶다" }], kkRead: false };
  var VSQ = [
    { show: function () { return mini("kkroom", KK_ST); }, a: "kk", why: "노란 말풍선, 옆에 노란 숫자 <b>1</b> — 카톡이에요." },
    { show: function () { return mini("convo", SMS_ST); }, a: "sms", why: "파란 말풍선, 위에 <b>전화번호</b>가 보여요 — 문자예요." },
    { show: function () { return '<div style="text-align:center;transform:scale(1.8);margin:30px 0">' + P.icOnly("kakao") + "</div>"; }, a: "kk", why: "노란색 앱은 <b>카카오톡</b>이에요." },
    { show: function () { return '<div style="text-align:center;transform:scale(1.8);margin:30px 0">' + P.icOnly("msg") + "</div>"; }, a: "sms", why: "파란 말풍선 앱은 <b>메시지</b>(문자)예요." },
    { text: "내가 보낸 말 옆에 <b>노란 숫자 1</b>이 있어요.", a: "kk", why: "숫자 1은 '아직 안 읽음'이라는 카톡 표시예요." },
    { text: "<b>[택배] 오늘 배송 예정입니다</b> 하는 알림이 <b>전화번호</b>로 왔어요.", a: "sms", why: "택배·병원·은행 알림은 주로 문자로 와요." },
    { text: "<b>친구 목록</b>에서 '딸'을 골라 말을 보냈어요.", a: "kk", why: "친구 목록이 있는 건 카톡이에요." },
    { text: "와이파이도 데이터도 꺼져 있는데 보낼 수 있었어요.", a: "sms", why: "문자는 인터넷이 없어도 전화 신호로 가요." },
    { show: function () { return mini("msglist", {}); }, a: "sms", why: "'메시지'라고 쓰여 있고 번호가 보여요 — 문자 앱이에요." },
    { show: function () { return mini("kkfriends", {}); }, a: "kk", why: "'친구' 목록과 노란 사람 ＋ 단추 — 카톡이에요." },
    { text: "보내기 단추가 <b>노란색</b>이에요.", a: "kk", why: "카톡은 보내기 단추도 노랗지요." },
    { text: "<b>보건소에서 예방접종 안내</b>가 왔어요. 번호가 033으로 시작해요.", a: "sms", why: "번호로 온 안내는 문자예요." }
  ];

  function showVs(daily) {
    var h = '<div class="page"><div class="top-bar"><button class="back-btn" data-go="#/">← 처음</button><h2>카톡일까? 문자일까?</h2></div>' +
      '<div class="vs-pair"><div><div class="vs-cap" style="color:#1d4ed8">✉️ 문자</div>' + P.frame(P.render("convo", SMS_ST), { noHw: true, noNav: true }).replace('class="phone"', 'class="phone" style="pointer-events:none"') + "</div>" +
      '<div><div class="vs-cap" style="color:#8a6d00">💛 카톡</div>' + P.frame(P.render("kkroom", KK_ST), { noHw: true, noNav: true }).replace('class="phone"', 'class="phone" style="pointer-events:none"') + "</div></div>" +
      '<div class="vs-pair" style="align-items:start"><ul class="vs-list"><li>🔵 <b>파란</b> 앱 \'메시지\'</li><li>📞 <b>전화번호</b>로 가요</li><li>📡 인터넷 없어도 가요</li><li>💬 내 말풍선 파란색</li></ul>' +
      '<ul class="vs-list"><li>🟡 <b>노란</b> 앱 \'카카오톡\'</li><li>👥 <b>친구 목록</b>에서 골라요</li><li>🌐 <b>인터넷</b>(와이파이·데이터)으로 가요</li><li>1️⃣ 안 읽으면 숫자 <b>1</b></li></ul></div>' +
      '<button class="big-btn primary" id="vsStart"><span class="ico">🎯</span><span>맞히기 놀이 시작<span class="sub">6문제</span></span></button>' +
      '<button class="big-btn" id="vsSay"><span class="ico">🔊</span><span>차이점 들어 보기</span></button></div>';
    app.innerHTML = h;
    $("#vsSay").onclick = function () {
      speak("문자는 파란 메시지 앱이에요. 전화번호로 가고, 인터넷이 없어도 가요. 카톡은 노란 카카오톡 앱이에요. 친구 목록에서 골라 인터넷으로 보내고, 상대가 안 읽으면 노란 숫자 1이 보여요.", true);
    };
    $("#vsStart").onclick = function () { vsGame(daily); };
  }

  function vsGame(daily) {
    var pool = VSQ.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    var qs = pool.slice(0, 6), n = 0, right = 0;
    function ask() {
      var q = qs[n];
      app.innerHTML = '<div class="page"><div class="top-bar"><button class="back-btn" data-go="#/vs">← 그만</button><h2>' + (n + 1) + " / " + qs.length + "</h2></div>" +
        (q.show ? q.show() : '<div class="big-btn" style="font-weight:600;cursor:default">💭 ' + q.text + "</div>") +
        '<div class="quiz-q">이건 카톡일까요, 문자일까요?</div>' +
        '<div class="ans-row"><button class="big-btn" data-a="kk" style="background:#fff7b8;border-color:#e6c800"><span style="font-size:40px">💛</span>카톡</button>' +
        '<button class="big-btn" data-a="sms" style="background:#e3edff;border-color:#7aa2f7"><span style="font-size:40px">✉️</span>문자</button></div>' +
        '<div class="feedback" id="fb"></div><button class="big-btn primary hidden" id="vsNext"><span class="ico">▶</span><span>' + (n === qs.length - 1 ? "결과 보기" : "다음 문제") + "</span></button></div>";
      speak("이건 카톡일까요, 문자일까요?" + (q.text ? " " + q.text : ""));
      var answered = false;
      app.querySelectorAll("[data-a]").forEach(function (b) {
        b.onclick = function () {
          var fb = $("#fb");
          if (b.getAttribute("data-a") === q.a) {
            if (!answered) right++;
            answered = true;
            fb.className = "feedback ok"; fb.innerHTML = "⭕ 맞았어요! " + q.why;
            speak("맞았어요! " + q.why);
            $("#vsNext").classList.remove("hidden");
            app.querySelectorAll("[data-a]").forEach(function (x) { x.disabled = true; });
          } else {
            answered = true;
            fb.className = "feedback no"; fb.innerHTML = "다시 한 번 생각해 볼까요? 색깔을 잘 보세요.";
            speak("다시 한 번 생각해 볼까요? 색깔을 잘 보세요.");
          }
        };
      });
      $("#vsNext").onclick = function () { n++; if (n < qs.length) ask(); else { record("vs"); showPraise("카톡·문자 구별 (" + right + "/" + qs.length + " 한 번에 맞힘)", daily, "#/vs"); } };
    }
    ask();
  }

  // ===== 폰 낱말 퀴즈 (Codex 쪽 quiz.js 연결) =====
  function showQuiz(daily) {
    app.innerHTML = '<div class="page"><div class="top-bar"><button class="back-btn" data-go="#/">← 처음</button><h2>폰 낱말 퀴즈</h2></div>' +
      '<div id="quizHost" class="quiz-host"></div><div id="quizAfter"></div></div>';
    var host = $("#quizHost");
    if (typeof window.startQuiz !== "function") {
      host.innerHTML = '<div class="prep">🛠️ 낱말 퀴즈는 <b>준비 중</b>이에요.<br>조금만 기다려 주세요!</div>';
      return;
    }
    var finished = false;
    function done(score, total) {
      if (finished) return; finished = true;
      record("quiz");
      $("#quizAfter").innerHTML = '<p class="note" style="text-align:center">' + (typeof score === "number" ? "맞힌 문제: " + score + (total ? " / " + total : "") : "") + "</p>" +
        '<button class="big-btn primary" data-go="#/"><span class="ico">🏠</span><span>처음 화면으로</span></button>';
      if (daily) speak("퀴즈를 마쳤어요. 잘하셨어요!");
    }
    try {
      window.startQuiz(host, { count: 5, daily: !!daily, onDone: done, onFinish: done, speak: function (t) { speak(t, true); } });
    } catch (e) {
      host.innerHTML = '<div class="prep">퀴즈를 여는 중에 문제가 생겼어요.<br>잠시 뒤에 다시 해 보세요.</div>';
      return;
    }
  }

  route();
})();
