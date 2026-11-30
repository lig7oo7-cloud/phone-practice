/* 가상 갤럭시 폰 화면들. 각 화면 함수는 상태(st)를 받아 HTML을 돌려준다.
   누를 수 있는 곳에는 data-t="이름" 을 붙인다. */
(function () {
  "use strict";

  // ---- 아이콘(실제 로고를 복제하지 않고 색·모양만 비슷하게) ----
  var I = {
    phone: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.6 3.4 6L4.5 21l4.3-2.4c1 .3 2.1.4 3.2.4 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M9 4 7.2 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.2L15 4zm3 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>',
    gallery: '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.2" fill="#ffd34d"/><circle cx="7.5" cy="12" r="3.2" fill="#ff6b8b"/><circle cx="16.5" cy="12" r="3.2" fill="#7bd36a"/><circle cx="12" cy="16.5" r="3.2" fill="#6bb6ff"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5z"/></svg>',
    talk: '<svg viewBox="0 0 24 24"><path fill="#3a1d1d" d="M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 6l-1 3.6 4.1-2.7c.6.1 1.1.1 1.7.1 5 0 9-3.1 9-7s-4-7-9-7z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2" fill="#fff" stroke="#ddd"/><path d="M3 6.5 12 13l9-6.5" fill="none" stroke="#e0483e" stroke-width="2.4"/><path d="M3 7v11" stroke="#4285f4" stroke-width="2.4"/><path d="M21 7v11" stroke="#34a853" stroke-width="2.4"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3h-4l-.4 2.7a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1L11 21h4l.4-2.7a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="13" ry="4" transform="rotate(-25 12 12)"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2" fill="#fff"/><rect x="4" y="5" width="16" height="4" fill="#ff7a5c"/><text x="12" y="18" font-size="8" text-anchor="middle" fill="#333" font-family="sans-serif">1</text></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M6 7h5v1.6H6zM14 7.8h5v1.6h-5zM15.8 6h1.6v5h-1.6zM6 15h5v1.6H6zM14 14h5v1.4h-5zM14 17h5v1.4h-5z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5 8 12l7 7"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="5" width="14" height="14" rx="4.5"/></svg>',
    recent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 6v12M12 6v12M17 6v12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg>',
    sendDark: '<svg viewBox="0 0 24 24" fill="#3a1d1d"><path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.3V21h3.7L17.8 9.9l-3.7-3.7zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.4M8.3 13.2l7.4 4.4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    addFriend: '<svg viewBox="0 0 24 24" fill="none" stroke="#222" stroke-width="2"><circle cx="10" cy="8" r="3.6"/><path d="M3.5 20c0-3.6 3-5.6 6.5-5.6s6.5 2 6.5 5.6M19 8v6M16 11h6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="#222" stroke-width="2"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>',
    dots: '<svg viewBox="0 0 24 24" fill="#222"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>'
  };

  var APPS = {
    phone:   { name: "전화",     bg: "#1fb455", ic: I.phone },
    msg:     { name: "메시지",   bg: "#3b82f6", ic: I.msg },
    cam:     { name: "카메라",   bg: "#e8505b", ic: I.cam },
    gallery: { name: "갤러리",   bg: "#ffffff", ic: I.gallery },
    contacts:{ name: "연락처",   bg: "#f08a24", ic: I.person },
    kakao:   { name: "카카오톡", bg: "#fee500", ic: I.talk },
    gmail:   { name: "Gmail",    bg: "#ffffff", ic: I.mail },
    settings:{ name: "설정",     bg: "#6b7280", ic: I.gear },
    internet:{ name: "인터넷",   bg: "#7b5cd6", ic: I.globe },
    cal:     { name: "캘린더",   bg: "#4f7df0", ic: I.cal },
    calc:    { name: "계산기",   bg: "#2fa36b", ic: I.calc },
    clock:   { name: "시계",     bg: "#3d4a5c", ic: I.clock }
  };

  function appIcon(id, extraLab) {
    var a = APPS[id];
    return '<button class="app" data-t="app-' + id + '"><span class="ic" style="background:' + a.bg + '">' + a.ic +
      '</span><span class="lab">' + (extraLab || a.name) + '</span></button>';
  }
  function icOnly(id) {
    var a = APPS[id];
    return '<span class="ic" style="background:' + a.bg + '">' + a.ic + '</span>';
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function nowTime() { var d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function nowDate() {
    var d = new Date(), w = "일월화수목금토"[d.getDay()];
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + w + "요일";
  }
  function fmtNum(s) {
    s = s || "";
    if (s.length <= 3) return s;
    if (s.indexOf("02") === 0) return s; // 쓰지 않음
    if (s.length <= 7) return s.slice(0, 3) + "-" + s.slice(3);
    if (s.length === 10) return s.slice(0, 3) + "-" + s.slice(3, 6) + "-" + s.slice(6);
    return s.slice(0, 3) + "-" + s.slice(3, 7) + "-" + s.slice(7);
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function sb(dark, st) {
    return '<div class="sb' + (dark ? " dark" : "") + '"><span>' + nowTime() + '</span><span class="icons">' +
      (st && st.wifi ? "📶" : "") + '<span>▂▄▆</span><span>🔋</span></span></div>';
  }
  function pic(n, extra) { return '<span class="pic p' + n + '"' + (extra || "") + '>' + (n === 1 ? '<span class="tree"></span>' : "") + '</span>'; }

  // 글자판(실제 자판 대신 큰 단어 단추) / 숫자판
  function kbd(st) {
    if (!st.kbd) return "";
    if (st.kbd === "num") {
      var k = "";
      "123456789".split("").concat(["", "0", "⌫"]).forEach(function (c) {
        if (!c) { k += "<span></span>"; return; }
        k += '<button class="chipk" data-t="' + (c === "⌫" ? "k-del" : "k-" + c) + '">' + c + "</button>";
      });
      return '<div class="kbd"><div class="kbd-title">숫자 자판</div><div class="numkbd">' + k + "</div></div>";
    }
    var chips = (st.chips || []).map(function (c, i) {
      return '<button class="chipk" data-t="chip-' + i + '">' + esc(c) + "</button>";
    }).join("");
    return '<div class="kbd"><div class="kbd-title">글자 자판 (연습용: 낱말을 눌러요)</div><div class="chips">' + chips + "</div></div>";
  }
  function overlays(st) {
    var h = kbd(st);
    if (st.toast) h += '<div class="toast">' + esc(st.toast) + "</div>";
    if (st.vol != null && st.showVol) h += '<div class="volpop"><div class="vf" style="height:' + (st.vol * 10) + '%"></div><div class="vi">🔊</div></div>';
    if (st.capture) h += '<div class="cap-flash"></div><div class="cap-bar"><span class="mini"></span><span>화면을 찍었어요.<br>갤러리에 저장됨</span></div>';
    if (st.qp) h += qp(st);
    return h;
  }
  function qp(st) {
    var t = [["q-wifi", "📶", "와이파이", st.wifi], ["q-sound", "🔔", "소리", true], ["q-bt", "✱", "블루투스", false], ["q-rot", "⟳", "자동 회전", false],
      ["q-air", "✈", "비행기 탑재 모드", false], ["q-flash", "🔦", "손전등", false], ["q-data", "⇅", "모바일 데이터", true], ["q-loc", "📍", "위치", false]];
    return '<div class="qp"><div class="qtime">' + nowTime() + ' <span style="font-size:.5em">' + nowDate() + '</span></div><div class="qgrid">' +
      t.map(function (x) { return '<button class="qt' + (x[3] ? " on" : "") + '" data-t="' + x[0] + '"><span class="qc">' + x[1] + "</span>" + x[2] + "</button>"; }).join("") +
      "</div></div>";
  }

  var CONTACTS = [
    { id: "son", name: "아들", num: "01012345678", col: "#5b8def" },
    { id: "daughter", name: "딸", num: "01087654321", col: "#e0679a" },
    { id: "sister", name: "큰언니", num: "01022223333", col: "#8b6fd6" },
    { id: "clinic", name: "보건소", num: "0334405555", col: "#2fa36b" }
  ];
  function contactById(id) { for (var i = 0; i < CONTACTS.length; i++) if (CONTACTS[i].id === id) return CONTACTS[i]; return null; }

  var S = {};

  S.home = function (st) {
    return '<div class="home">' + sb(false, st) +
      '<div class="clock"><div class="t">' + nowTime() + '</div><div class="d">' + nowDate() + " ☀ 맑음</div></div>" +
      '<div class="apps">' + ["gallery", "contacts", "kakao", "gmail", "settings", "cal", "calc", "clock"].map(function (a) { return appIcon(a); }).join("") + "</div>" +
      '<div class="dock">' + ["phone", "msg", "internet", "cam"].map(function (a) { return appIcon(a); }).join("") + "</div>" +
      '<div class="pull-zone" data-t="pull"></div>' + (st.palmZone ? '<div class="palm-zone" data-t="palm-zone"></div>' : "") + overlays(st) + "</div>";
  };

  S.dialer = function (st) {
    var keys = [["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], ["*", ""], ["0", "+"], ["#", ""]];
    var who = "";
    CONTACTS.forEach(function (c) { if (c.num === st.dial) who = c.name; });
    return '<div style="height:100%;position:relative">' + sb(false, st) +
      '<div class="dial-num">' + (fmtNum(st.dial) || "&nbsp;") + '</div><div class="dial-name">' + who + "</div>" +
      '<div class="keypad">' + keys.map(function (k) { return '<button class="key" data-t="k-' + k[0] + '">' + k[0] + "<small>" + (k[1] || "&nbsp;") + "</small></button>"; }).join("") + "</div>" +
      '<button class="call-btn" data-t="call">' + I.phone + "</button>" +
      '<div class="tabs"><span class="on">키패드</span><span>최근기록</span><span>연락처</span></div>' + overlays(st) + "</div>";
  };

  S.calling = function (st) {
    var c = st.callee || { name: "아들", num: "01012345678" };
    return '<div class="callscr">' + sb(true, st) + '<div class="bigav">👤</div><div class="who">' + esc(c.name) + '</div><div class="num">' + fmtNum(c.num) +
      '</div><div class="state">' + (st.callState || "전화 거는 중…") + "</div>" +
      '<div class="ops"><div><i>⏺</i>녹음</div><div><i>📹</i>영상통화</div><div><i>🔊</i>스피커</div><div><i>🎙</i>내 소리 끄기</div><div><i>⌨</i>키패드</div><div><i>🎧</i>블루투스</div></div>' +
      '<button class="end-btn" data-t="end">' + I.phone + "</button>" + overlays(st) + "</div>";
  };

  S.incoming = function (st) {
    return '<div class="callscr">' + sb(true, st) + '<div class="state" style="margin-top:10cqw">전화가 왔어요</div><div class="bigav">👤</div><div class="who">딸</div><div class="num">휴대전화 010-8765-4321</div>' +
      '<div class="incoming-row"><div><div class="swipe-hint">받기 →</div><button class="ans-btn green" data-t="answer">' + I.phone + '</button></div>' +
      '<div><div class="swipe-hint">← 거절</div><button class="ans-btn red" data-t="decline">' + I.phone + "</button></div></div>" + overlays(st) + "</div>";
  };

  S.contacts = function (st) {
    var list = CONTACTS.slice();
    if (st.newContact) list.push({ name: st.newContact, num: st.cNum, col: "#c77d2a" });
    list.sort(function (a, b) { return a.name < b.name ? -1 : 1; });
    return '<div class="grey-bg" style="position:relative">' + sb(false, st) + '<div class="bigtitle">연락처</div>' +
      '<div class="appbar" style="min-height:0;padding-top:0"><span class="title" style="font-size:4.4cqw;color:#666">내 연락처 ' + list.length + '개</span>' +
      '<button class="ibtn" data-t="c-add" aria-label="추가">' + I.plus + '</button><button class="ibtn" data-t="c-search">' + I.search + "</button></div>" +
      '<div class="card-group">' + list.map(function (c) {
        return '<button class="row" data-t="c-' + (c.id || "new") + '"><span class="av" style="background:' + c.col + '">' + esc(c.name[0]) + '</span><span class="main"><span class="nm">' + esc(c.name) + "</span></span></button>";
      }).join("") + "</div>" + overlays(st) + "</div>";
  };

  S.newcontact = function (st) {
    return '<div style="height:100%;position:relative;background:#fff">' + sb(false, st) +
      '<div class="appbar"><button class="ibtn" data-t="nc-cancel">' + I.back + '</button><span class="title">새 연락처</span></div>' +
      '<div style="text-align:center;margin:2cqw 0 4cqw"><span class="av" style="display:inline-flex;width:20cqw;height:20cqw;border-radius:50%;background:#ddd;align-items:center;justify-content:center;font-size:9cqw">📷</span></div>' +
      '<button class="field' + (st.focus === "name" ? " active" : "") + '" data-t="f-name">' + (st.cName ? esc(st.cName) : '<span class="ph">이름</span>') + "</button>" +
      '<button class="field' + (st.focus === "num" ? " active" : "") + '" data-t="f-num">' + (st.cNum ? fmtNum(st.cNum) : '<span class="ph">전화번호</span>') + "</button>" +
      '<div style="display:flex;justify-content:space-around;margin-top:4cqw;font-size:4.4cqw"><button class="row" style="justify-content:center;width:40%" data-t="nc-cancel2">취소</button><button class="row" style="justify-content:center;width:40%;font-weight:700" data-t="save">저장</button></div>' +
      overlays(st) + "</div>";
  };

  S.contactview = function (st) {
    return '<div class="grey-bg" style="position:relative">' + sb(false, st) +
      '<div style="text-align:center;padding:12cqw 0 4cqw"><span class="av" style="display:inline-flex;width:24cqw;height:24cqw;border-radius:50%;background:#c77d2a;color:#fff;align-items:center;justify-content:center;font-size:11cqw">' + esc((st.cName || "?")[0]) + '</span>' +
      '<div style="font-size:7cqw;margin-top:3cqw">' + esc(st.cName) + '</div><div style="color:#666">' + fmtNum(st.cNum) + "</div></div>" +
      '<div style="display:flex;justify-content:space-around;padding:4cqw"><span>📞 전화</span><span>💬 문자</span><span>📹 영상</span></div>' + overlays(st) + "</div>";
  };

  // ---- 메시지(문자) ----
  S.msglist = function (st) {
    var threads = [
      { n: "아들", m: "엄마 저녁 드셨어요?", t: "오후 6:12", c: "#5b8def" },
      { n: "보건소", m: "[보건소] 독감 예방접종 안내입니다", t: "어제", c: "#2fa36b" },
      { n: "1588-0000", m: "[택배] 오늘 배송 예정입니다", t: "11월 28일", c: "#999" }
    ];
    return '<div class="grey-bg" style="position:relative">' + sb(false, st) + '<div class="bigtitle">메시지</div>' +
      '<div class="card-group">' + threads.map(function (x, i) {
        return '<button class="row" data-t="th-' + i + '"><span class="av" style="background:' + x.c + '">' + x.n[0] + '</span><span class="main"><span class="nm">' + x.n + '</span><div class="sm">' + x.m + '</div></span><span class="side">' + x.t + "</span></button>";
      }).join("") + "</div>" +
      '<button class="fab" style="background:#3b82f6;color:#fff" data-t="compose">' + I.msg + "</button>" + overlays(st) + "</div>";
  };

  S.pickto = function (st) {
    return '<div style="height:100%;position:relative;background:#fff">' + sb(false, st) +
      '<div class="appbar"><button class="ibtn" data-t="pk-back">' + I.back + '</button><span class="title">받는 사람</span></div>' +
      '<div class="field" style="min-height:0"><span class="ph">이름이나 번호 입력</span></div>' +
      '<div class="list">' + CONTACTS.map(function (c) {
        return '<button class="row" data-t="to-' + c.id + '"><span class="av" style="background:' + c.col + '">' + c.name[0] + '</span><span class="main"><span class="nm">' + c.name + '</span><div class="sm">' + fmtNum(c.num) + "</div></span></button>";
      }).join("") + "</div>" + overlays(st) + "</div>";
  };

  S.convo = function (st) {
    var msgs = (st.msgs || []).map(function (m) {
      return '<div class="bub ' + (m.me ? "me" : "you") + '">' + (m.img ? pic(m.img, ' style="display:block;width:36cqw;height:26cqw;border-radius:3cqw"') : esc(m.text)) + "</div>";
    }).join("");
    return '<div class="convo" style="position:relative">' + sb(false, st) +
      '<div class="appbar" style="border-bottom:1px solid #eee"><button class="ibtn" data-t="cv-back">' + I.back + '</button><span class="title" style="font-size:5cqw">' + esc(st.to || "아들") + '<div style="font-size:3.4cqw;color:#777;font-weight:400">' + fmtNum(st.toNum || "01012345678") + '</div></span><button class="ibtn">' + I.phone.replace('fill="#fff"', 'fill="#222"') + "</button></div>" +
      '<div class="msgs">' + msgs + "</div>" +
      '<div class="inbar"><button class="plus" data-t="cv-plus">' + I.plus + '</button><button class="box' + (st.msgText ? " filled" : "") + '" data-t="box">' + (st.msgText ? esc(st.msgText) : "메시지 입력") + '</button><button class="send" data-t="send">' + I.send + "</button></div>" +
      overlays(st) + "</div>";
  };

  // ---- 카메라·갤러리 ----
  S.cam = function (st) {
    return '<div class="cam" style="position:relative">' + sb(true, st) + '<div class="view"><span class="tree" style="position:absolute;bottom:30%;left:30%;width:14%;height:34%;background:#2f6b2a;border-radius:50% 50% 10% 10%"></span><div class="flash' + (st.flash ? " go" : "") + '"></div></div>' +
      '<div class="modes"><span>인물 사진</span><b>사진</b><span>동영상</span></div>' +
      '<div class="ctrl"><button class="thumb" data-t="thumb">' + (st.photos ? pic(1, ' style="display:block;width:100%;height:100%"') : "") + '</button><button class="shutter" data-t="shutter" aria-label="찍기"></button><button class="flip" data-t="flip">⟲</button></div>' +
      overlays(st) + "</div>";
  };

  function galList(st) {
    var arr = [];
    if (st.shot) arr.push(6);
    for (var i = 0; i < (st.photos || 0); i++) arr.push(1);
    return arr.concat([2, 3, 4, 5, 2, 3, 4, 5, 3]).slice(0, 12);
  }
  S.gallery = function (st) {
    return '<div style="height:100%;position:relative;background:#fff">' + sb(false, st) + '<div class="bigtitle" style="padding:6cqw 0 3cqw;font-size:7cqw">갤러리</div>' +
      '<div class="gal-grid">' + galList(st).map(function (n, i) {
        if (n === 6) return '<button class="pic" data-t="g-' + i + '" style="background:#fff;border:1px solid #ccc;font-size:3cqw">📱<br>캡처</button>';
        return '<button class="pic p' + n + '" data-t="g-' + i + '">' + (n === 1 ? '<span class="tree"></span>' : "") + "</button>";
      }).join("") + "</div>" +
      '<div class="tabs"><span class="on">사진</span><span>앨범</span><span>스토리</span><span>메뉴</span></div>' + overlays(st) + "</div>";
  };

  S.viewer = function (st) {
    var sheet = "";
    if (st.sheet) {
      sheet = '<div class="dim"></div><div class="sheet"><div class="sh-title">공유 (보낼 곳 고르기)</div><div class="sh-apps">' +
        [["sh-kakao", "kakao", "카카오톡"], ["sh-msg", "msg", "메시지"], ["sh-gmail", "gmail", "Gmail"], ["sh-near", "internet", "가까운 기기"]].map(function (x) {
          return '<button class="app" data-t="' + x[0] + '">' + icOnly(x[1]) + '<span class="lab">' + x[2] + "</span></button>";
        }).join("") + "</div></div>";
    }
    return '<div class="viewer" style="position:relative">' + sb(true, st) + pic(st.viewPic || 1) +
      '<div class="bar"><button data-t="v-heart">' + I.heart + '즐겨찾기</button><button data-t="v-edit">' + I.edit + '편집</button><button data-t="share">' + I.share + '공유</button><button data-t="v-del">' + I.trash + "삭제</button></div>" +
      sheet + overlays(st) + "</div>";
  };

  // ---- 카카오톡 흉내 ----
  var KF = [
    { id: "daughter", name: "딸", msg: "엄마 사랑해요", col: "#e0679a" },
    { id: "son", name: "아들", msg: "", col: "#5b8def" },
    { id: "church", name: "교회 권사님", msg: "주일에 뵈어요", col: "#8b6fd6" }
  ];
  S.kkfriends = function (st) {
    var list = KF.slice();
    if (st.kkNew) list.push({ id: "new", name: st.kkNew, msg: "", col: "#c77d2a" });
    var sheet = "";
    if (st.kkAddMenu) {
      sheet = '<div class="dim"></div><div class="sheet"><div class="sh-title">친구 추가</div>' +
        [["ka-qr", "▣ QR코드(네모 무늬 사진)"], ["ka-contact", "📞 연락처로 추가"], ["ka-id", "🔍 ID로 추가"], ["ka-rec", "👥 추천친구"]].map(function (x) {
          return '<button class="row" data-t="' + x[0] + '" style="font-size:4.6cqw;padding:3.4cqw 2cqw">' + x[1] + "</button>";
        }).join("") + "</div>";
    }
    return '<div class="kk">' + sb(false, st) +
      '<div class="kk-top"><span class="title">친구</span><button class="ibtn" style="background:none;border:none;width:10cqw;height:10cqw;padding:1cqw" data-t="kk-search">' + I.search + '</button><button class="ibtn" style="background:none;border:none;width:10cqw;height:10cqw;padding:1cqw" data-t="kk-add">' + I.addFriend + "</button></div>" +
      '<div class="list"><div class="row"><span class="av" style="background:#9aa;width:13cqw;height:13cqw">나</span><span class="main"><span class="nm">엄마(나)</span></span></div>' +
      '<div style="font-size:3.4cqw;color:#888;padding:2cqw">친구 ' + list.length + "</div>" +
      list.map(function (f) {
        return '<button class="row" data-t="kf-' + f.id + '"><span class="av" style="background:' + f.col + ';border-radius:35%">' + f.name[0] + '</span><span class="main"><span class="nm">' + f.name + '</span><div class="sm">' + f.msg + "</div></span></button>";
      }).join("") + "</div>" +
      '<div class="kk-tabs"><button class="on" data-t="kt-friends"><i>👤</i>친구</button><button data-t="kt-chats"><i>💬</i>채팅</button><button data-t="kt-more"><i>⋯</i>더보기</button></div>' +
      sheet + overlays(st) + "</div>";
  };

  S.kkprofile = function (st) {
    return '<div style="height:100%;position:relative;background:linear-gradient(180deg,#8fa6b8,#5f7487);color:#fff;display:flex;flex-direction:column;align-items:center">' + sb(true, st) +
      '<div style="margin-top:auto;width:24cqw;height:24cqw;border-radius:35%;background:#e0679a;display:flex;align-items:center;justify-content:center;font-size:10cqw">딸</div>' +
      '<div style="font-size:6cqw;margin-top:3cqw">딸</div><div style="font-size:3.8cqw;opacity:.9">엄마 사랑해요</div>' +
      '<div style="display:flex;gap:10cqw;margin:10cqw 0 10cqw;border-top:1px solid rgba(255,255,255,.3);padding-top:5cqw;width:100%;justify-content:center">' +
      '<button style="background:none;border:none;color:#fff;font-size:3.6cqw;display:flex;flex-direction:column;align-items:center;padding:2cqw;border-radius:3cqw" data-t="pf-chat"><span style="font-size:7cqw">💬</span>1:1 채팅</button>' +
      '<button style="background:none;border:none;color:#fff;font-size:3.6cqw;display:flex;flex-direction:column;align-items:center;padding:2cqw" data-t="pf-call"><span style="font-size:7cqw">📞</span>통화하기</button>' +
      '<button style="background:none;border:none;color:#fff;font-size:3.6cqw;display:flex;flex-direction:column;align-items:center;padding:2cqw" data-t="pf-face"><span style="font-size:7cqw">📹</span>페이스톡</button></div>' +
      overlays(st) + "</div>";
  };

  S.kkroom = function (st) {
    var msgs = (st.kmsgs || []).map(function (m) {
      var body = m.img ? pic(m.img, ' style="display:block;width:36cqw;height:26cqw;border-radius:2cqw"') : esc(m.text);
      if (m.me) return '<div class="kline me">' + (st.kkRead ? "" : '<span class="one">1</span>') + '<span class="tm">오후 3:20</span><div class="kb me"' + (m.img ? ' style="padding:1cqw;background:none"' : "") + ">" + body + "</div></div>";
      return '<div class="kline"><span class="av" style="width:9cqw;height:9cqw;border-radius:35%;background:#e0679a;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:3.6cqw">' + esc((st.kkWho || "딸")[0]) + '</span><div class="kb">' + body + '</div><span class="tm">오후 3:21</span></div>';
    }).join("");
    return '<div class="kkroom" style="position:relative">' + sb(false, st) +
      '<div class="hdr"><button class="ibtn" style="background:none;border:none;width:9cqw;height:9cqw;padding:0" data-t="kr-back">' + I.back + "</button>" + esc(st.kkWho || "딸") + "</div>" +
      '<div class="msgs">' + msgs + "</div>" +
      '<div class="inbar"><button class="plus" data-t="kr-plus">' + I.plus + '</button><button class="box' + (st.msgText ? " filled" : "") + '" data-t="box">' + (st.msgText ? esc(st.msgText) : "") + '</button><button class="send" data-t="send">' + I.sendDark + "</button></div>" +
      overlays(st) + "</div>";
  };

  S.kkpick = function (st) {
    return '<div style="height:100%;position:relative;background:#fff">' + sb(false, st) +
      '<div class="appbar"><button class="ibtn" data-t="kp-x">✕</button><span class="title">공유 대상 선택</span><button class="ibtn" style="width:auto;padding:0 2cqw;font-size:4.6cqw;font-weight:700;color:' + (st.kkSel ? "#111" : "#bbb") + '" data-t="kp-ok">확인</button></div>' +
      '<div class="list">' + KF.map(function (f) {
        var on = st.kkSel === f.id;
        return '<button class="row" data-t="kp-' + f.id + '"><span class="av" style="background:' + f.col + ';border-radius:35%">' + f.name[0] + '</span><span class="main"><span class="nm">' + f.name + '</span></span><span style="width:6cqw;height:6cqw;border-radius:50%;border:2px solid ' + (on ? "#fee500" : "#ccc") + ";background:" + (on ? "#fee500" : "#fff") + '"></span></button>';
      }).join("") + "</div>" + overlays(st) + "</div>";
  };

  S.kkaddform = function (st) {
    return '<div style="height:100%;position:relative;background:#fff">' + sb(false, st) +
      '<div class="appbar"><button class="ibtn" data-t="kf-x">✕</button><span class="title">연락처로 친구 추가</span></div>' +
      '<button class="field' + (st.focus === "name" ? " active" : "") + '" data-t="f-name">' + (st.cName ? esc(st.cName) : '<span class="ph">친구 이름</span>') + "</button>" +
      '<button class="field' + (st.focus === "num" ? " active" : "") + '" data-t="f-num">' + (st.cNum ? fmtNum(st.cNum) : '<span class="ph">전화번호</span>') + "</button>" +
      '<button style="display:block;width:calc(100% - 8cqw);margin:4cqw;padding:3.4cqw;border:none;border-radius:3cqw;font-size:4.6cqw;font-weight:700;background:' + (st.cName && st.cNum && st.cNum.length >= 10 ? "#fee500" : "#eee") + '" data-t="kk-addok">친구 추가</button>' +
      overlays(st) + "</div>";
  };

  // ---- Gmail 흉내 ----
  S.gminbox = function (st) {
    var mails = [["보건소", "건강검진 결과 안내", "#2fa36b"], ["아들", "가족사진 보내요", "#5b8def"], ["은행", "이번 달 거래 내역", "#999"]];
    return '<div class="gm">' + sb(false, st) + '<div class="search">☰ &nbsp;메일 검색</div><div style="font-size:3.4cqw;color:#666;padding:0 5cqw">받은편지함</div>' +
      '<div class="list">' + mails.map(function (m, i) {
        return '<button class="row" data-t="ml-' + i + '"><span class="av" style="background:' + m[2] + '">' + m[0][0] + '</span><span class="main"><span class="nm">' + m[0] + '</span><div class="sm">' + m[1] + "</div></span></button>";
      }).join("") + "</div>" +
      '<button class="compose" data-t="compose">' + I.pen + " 편지 쓰기</button>" + overlays(st) + "</div>";
  };

  S.gmcompose = function (st) {
    function f(key, lab, ph) {
      return '<button class="mfield' + (key === "body" ? " mbody" : "") + '" data-t="f-' + key + '"' + (key === "body" ? ' style="min-height:30cqw"' : "") + '><span class="k">' + lab + "</span>" +
        (st["m_" + key] ? "<span>" + esc(st["m_" + key]) + "</span>" : '<span class="ph">' + ph + "</span>") + "</button>";
    }
    return '<div class="gm">' + sb(false, st) +
      '<div class="appbar"><button class="ibtn" data-t="gc-back">' + I.back + '</button><span class="title">편지 쓰기</span><button class="ibtn" data-t="g-attach">📎</button><button class="ibtn" data-t="send" style="color:#1a73e8">' + I.send.replace('fill="#fff"', 'fill="#1a73e8"') + "</button></div>" +
      '<div class="mfield"><span class="k">보낸사람</span><span>mom@example.com</span></div>' +
      f("to", "받는사람", "") + f("sub", "제목", "제목") + f("body", "", "이메일 작성") + overlays(st) + "</div>";
  };

  // ---- 설정 ----
  function setRow(t, ic, col, nm, sm) {
    return '<button class="row" data-t="' + t + '"><span class="sic" style="background:' + col + '">' + ic + '</span><span class="main"><span class="nm">' + nm + '</span><div class="sm">' + sm + "</div></span></button>";
  }
  S.settings = function (st) {
    return '<div class="set">' + sb(false, st) + '<div class="bigtitle" style="padding:8cqw 0 4cqw">설정</div>' +
      '<div class="card-group">' + setRow("s-conn", "📶", "#3e6ff4", "연결", "Wi-Fi(와이파이) · 블루투스") + setRow("s-sound", "🔊", "#d85fd0", "소리 및 진동", "소리 크기 · 벨소리") + setRow("s-noti", "🔔", "#f07a3a", "알림", "앱 알림") + "</div>" +
      '<div class="card-group">' + setRow("s-display", "☀", "#2fa36b", "디스플레이", "밝기 · 글자 크기") + setRow("s-wall", "🖼", "#e0679a", "배경화면", "홈 화면 · 잠금 화면") + setRow("s-useful", "✨", "#d9a21b", "유용한 기능", "모션 및 제스처") + "</div>" +
      overlays(st) + "</div>";
  };
  S.display = function (st) {
    return '<div class="set">' + sb(false, st) + '<div class="appbar"><button class="ibtn" data-t="d-back">' + I.back + '</button><span class="title">디스플레이</span></div>' +
      '<div class="card-group">' + setRow("d-mode", "◐", "#555", "라이트 / 다크 모드", "밝은 화면") + setRow("d-bright", "☀", "#d9a21b", "밝기", "") + "</div>" +
      '<div class="card-group">' + setRow("s-font", "가", "#3e6ff4", "글자 크기와 스타일", "글자 크기 · 굵은 글씨") + setRow("d-zoom", "🔍", "#2fa36b", "화면 크게/작게", "") + "</div>" +
      overlays(st) + "</div>";
  };
  S.font = function (st) {
    var lv = st.font || 3, sz = 3.2 + lv * 0.55;
    return '<div class="set">' + sb(false, st) + '<div class="appbar"><button class="ibtn" data-t="fo-back">' + I.back + '</button><span class="title">글자 크기와 스타일</span></div>' +
      '<div class="preview-text" style="font-size:' + sz + 'cqw">안녕하세요.<br>글자가 이만큼 커져요.</div>' +
      '<div class="card-group"><div class="slider-box"><div class="lab">글자 크기</div><div class="slider"><button data-t="f-minus">가-</button><div class="track"><div class="fill" style="width:' + (lv / 8 * 100) + '%"></div></div><button data-t="f-plus">가+</button></div></div></div>' +
      '<div class="card-group">' + '<div class="row"><span class="main"><span class="nm">굵은 글씨</span></span><span class="toggle"></span></div></div>' + overlays(st) + "</div>";
  };
  S.sound = function (st) {
    var lv = st.ring == null ? 3 : st.ring;
    return '<div class="set">' + sb(false, st) + '<div class="appbar"><button class="ibtn" data-t="so-back">' + I.back + '</button><span class="title">소리 및 진동</span></div>' +
      '<div class="card-group"><div class="row"><span class="main"><span class="nm">소리</span></span><span class="toggle on"></span></div></div>' +
      '<div class="card-group"><div class="slider-box"><div class="lab">벨소리 크기 (전화 올 때)</div><div class="slider"><button data-t="r-minus">−</button><div class="track"><div class="fill" style="width:' + (lv * 10) + '%"></div></div><button data-t="r-plus">＋</button></div></div>' +
      '<div class="slider-box"><div class="lab">미디어 (동영상·음악)</div><div class="slider"><span>🔈</span><div class="track"><div class="fill" style="width:50%"></div></div><span>🔊</span></div></div></div>' +
      overlays(st) + "</div>";
  };
  S.useful = function (st) {
    return '<div class="set">' + sb(false, st) + '<div class="appbar"><button class="ibtn" data-t="u-back">' + I.back + '</button><span class="title">모션 및 제스처</span></div>' +
      '<div class="card-group"><button class="row" data-t="u-palm"><span class="main"><span class="nm">손으로 밀어서 캡처</span><div class="sm">손 옆면으로 화면을 쓸면 찍혀요</div></span><span class="toggle' + (st.palm ? " on" : "") + '"></span></button></div>' + overlays(st) + "</div>";
  };

  // ---- 인터넷 ----
  S.browser = function (st) {
    var page = st.page === "weather"
      ? '<h3 style="margin:0 0 3cqw">오늘 날씨</h3><div style="font-size:12cqw">☀ 6°</div><div>강원 화천 · 맑음<br>낮 최고 9° / 아침 최저 -4°</div>'
      : '<h3 style="margin:0 0 3cqw">첫 화면</h3><button class="row" style="color:#1a56db;text-decoration:underline;font-size:5cqw" data-t="link-weather">☀ 오늘 날씨 보기</button><button class="row" style="color:#1a56db;text-decoration:underline;font-size:5cqw" data-t="link-news">📰 뉴스</button>';
    return '<div class="browser" style="position:relative">' + sb(false, st) + '<div class="url">🔒 ' + (st.page === "weather" ? "weather.example.kr" : "start.example.kr") + '</div><div class="webpage">' + page + "</div>" + overlays(st) + "</div>";
  };

  S.recents = function (st) {
    var cards = st.closed ? '<div style="color:#fff;font-size:4.4cqw">열린 앱이 없어요</div>' :
      [["internet", "인터넷"], ["kakao", "카카오톡"], ["cam", "카메라"]].map(function (a) {
        return '<div class="rc" data-t="rc-' + a[0] + '"><div class="rh" style="background:' + APPS[a[0]].bg + (a[0] === "kakao" ? ";color:#3a1d1d" : "") + '">' + a[1] + '</div><div class="rb" style="background:linear-gradient(#fafafa,#e8e8ec)"></div></div>';
      }).join("");
    return '<div class="recents" style="position:relative">' + sb(true, st) + '<div class="cards">' + cards + "</div>" +
      '<button class="closeall" data-t="closeall">모두 닫기</button>' + overlays(st) + "</div>";
  };

  // ---- 폰 전체 틀 ----
  function frame(inner, opts) {
    opts = opts || {};
    var hw = opts.noHw ? "" :
      '<button class="hw vup" data-t="hw-vup" aria-label="소리 키우기"></button>' +
      '<button class="hw vdown" data-t="hw-vdown" aria-label="소리 줄이기"></button>' +
      '<button class="hw power" data-t="hw-power" aria-label="전원"></button>' +
      '<span class="hw-label" style="top:22%">소리 ＋</span><span class="hw-label" style="top:30.5%">소리 －</span><span class="hw-label" style="top:43%">전원</span>';
    var nav = opts.noNav ? "" :
      '<div class="navbar"><button data-t="nav-recent" aria-label="최근 앱">' + I.recent + '</button><button data-t="nav-home" aria-label="홈">' + I.home + '</button><button data-t="nav-back" aria-label="뒤로">' + I.back + "</button></div>";
    return '<div class="phone">' + hw + '<div class="screen">' + inner + "</div>" + nav + "</div>";
  }

  window.Phone = {
    screens: S, frame: frame, icons: I, apps: APPS, appIcon: appIcon, icOnly: icOnly,
    contacts: CONTACTS, contactById: contactById, fmtNum: fmtNum, esc: esc,
    render: function (name, st) { var fn = S[name]; return fn ? fn(st) : '<div style="padding:20px">화면 없음: ' + name + "</div>"; }
  };
})();
