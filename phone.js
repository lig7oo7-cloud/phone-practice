/* 가상 갤럭시 A37 화면 (One UI 8 / 안드로이드 16, 한국판 기본 설정 기준).
   각 화면 함수는 상태(st)를 받아 HTML을 돌려준다. 누를 수 있는 곳에는 data-t="이름" 을 붙인다. */
(function () {
  "use strict";

  // ---- One UI 앱 아이콘 (둥근 사각, 48x48) ----
  var SQ = "M24 0C41.5 0 48 6.5 48 24S41.5 48 24 48 0 41.5 0 24 6.5 0 24 0z";
  function grad(id, a, b, x2, y2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 == null ? 0 : x2) + '" y2="' + (y2 == null ? 1 : y2) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
  }
  function icon(bg, body, defs) {
    return '<svg viewBox="0 0 48 48" class="aic">' + (defs ? "<defs>" + defs + "</defs>" : "") + '<path d="' + SQ + '" fill="' + bg + '"/>' + body + "</svg>";
  }
  var HANDSET = "M18.3 11.5c-2.3.1-3.9 1.4-4.4 3.5-.9 4.3-.9 13.7 0 18 .5 2.1 2.1 3.4 4.4 3.5l3.2-.4c1.1-.2 1.8-1.2 1.6-2.3l-.8-4.7c-.2-1.1-1.2-1.8-2.3-1.6l-1.5.2c-.7-2.6-.7-6 0-8.6l1.5.2c1.1.2 2.1-.5 2.3-1.6l.8-4.7c.2-1.1-.5-2.1-1.6-2.3z";
  function petals() {
    var s = "";
    for (var i = 0; i < 6; i++) s += '<ellipse cx="24" cy="16.2" rx="4.6" ry="6.6" fill="#fff" fill-opacity=".96" transform="rotate(' + (i * 60) + ' 24 24)"/>';
    return s + '<circle cx="24" cy="24" r="3.1" fill="#f05a22"/>';
  }
  function gearTeeth(col) {
    var s = "";
    for (var i = 0; i < 12; i++) s += '<rect x="22" y="9" width="4" height="6" rx="1.2" fill="' + col + '" transform="rotate(' + (i * 30) + ' 24 24)"/>';
    return s;
  }
  function today() { return new Date().getDate(); }

  var IC = {
    phone: function () { return icon("url(#gPh)", '<path d="' + HANDSET + '" fill="#fff" transform="translate(5.5 0)"/>', grad("gPh", "#45dd6e", "#0ba24a")); },
    msg: function () {
      return icon("url(#gMs)", '<path d="M24 12.3c-7.6 0-13.7 5-13.7 11.2 0 3.4 1.8 6.4 4.7 8.4l-1.1 4.8 5.4-2.7c1.5.4 3 .6 4.7.6 7.6 0 13.7-5 13.7-11.1S31.6 12.3 24 12.3z" fill="#fff"/>' +
        '<circle cx="18" cy="23.6" r="2.1" fill="#2b7ff6"/><circle cx="24" cy="23.6" r="2.1" fill="#2b7ff6"/><circle cx="30" cy="23.6" r="2.1" fill="#2b7ff6"/>', grad("gMs", "#45a8ff", "#1666ee"));
    },
    contacts: function () {
      return icon("url(#gCt)", '<circle cx="24" cy="24" r="14.5" fill="#c4211f"/><circle cx="24" cy="19.6" r="4.8" fill="#fff"/><path d="M15.3 32.6c1.2-4.6 4.7-7 8.7-7s7.5 2.4 8.7 7c-2.3 2.2-5.4 3.5-8.7 3.5s-6.4-1.3-8.7-3.5z" fill="#fff"/>', grad("gCt", "#f45b55", "#d42a2a"));
    },
    cam: function () {
      return icon("url(#gCm)", '<rect x="8.5" y="13.5" width="31" height="21.5" rx="6" fill="#f7f7f9"/><circle cx="24" cy="24.3" r="7.4" fill="#151517"/><circle cx="24" cy="24.3" r="4.9" fill="none" stroke="#4b7bea" stroke-width="1.3"/><circle cx="24" cy="24.3" r="2.4" fill="#000"/><circle cx="13.6" cy="17.4" r="1.4" fill="#e53935"/>', grad("gCm", "#e2e3e7", "#a6aab3"));
    },
    gallery: function () { return icon("url(#gGa)", petals(), grad("gGa", "#c434e0", "#ff7a1e", 1, 1)); },
    settings: function () {
      return icon("url(#gSe)", gearTeeth("#a9acb3") + '<circle cx="24" cy="24" r="10.4" fill="#a9acb3"/><circle cx="24" cy="24" r="6.4" fill="#26262b"/><path d="m20.6 20.6 6.8 6.8m0-6.8-6.8 6.8" stroke="#a9acb3" stroke-width="2"/><circle cx="24" cy="24" r="2.3" fill="#a9acb3"/>', grad("gSe", "#3d3d44", "#131316"));
    },
    internet: function () {
      return icon("url(#gIn)", '<circle cx="24" cy="24" r="10.6" fill="#eef0fb"/><ellipse cx="24" cy="24" rx="17" ry="5.2" fill="none" stroke="#86d1ff" stroke-width="2.6" transform="rotate(-38 24 24)"/><path d="M15.2 27.6a10.6 10.6 0 0 1 14-13.9" fill="none" stroke="#eef0fb" stroke-width="3" />', grad("gIn", "#5d7bff", "#5b26d0", 1, 1));
    },
    chrome: function () {
      return icon("#fff", '<path d="M24 24 13.6 18A12 12 0 0 1 34.4 18z" fill="#ea4335"/><path d="M24 24 34.4 18A12 12 0 0 1 24 36z" fill="#fbbc04"/><path d="M24 24 24 36A12 12 0 0 1 13.6 18z" fill="#34a853"/><circle cx="24" cy="24" r="5.6" fill="#fff"/><circle cx="24" cy="24" r="4.4" fill="#1a73e8"/>');
    },
    kakao: function () {
      return icon("#fee500", '<path d="M24 10.5c-8.6 0-15.5 5.4-15.5 12 0 4.3 2.9 8 7.1 10.2l-1.5 5.3c-.1.5.4.8.8.6l6.2-4.1c1 .1 1.9.2 2.9.2 8.6 0 15.5-5.4 15.5-12.1S32.6 10.5 24 10.5z" fill="#3c1e1e"/>' +
        '<text x="24" y="25.6" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="7.4" fill="#fee500" letter-spacing=".2">TALK</text>');
    },
    gmail: function () {
      return icon("#fff", '<path d="M10 18 16 22.5V15.5l-2.8-2.1C11.8 12.4 10 13.4 10 15z" fill="#c5221f"/><path d="M38 18 32 22.5V15.5l2.8-2.1c1.4-1 3.2 0 3.2 1.6z" fill="#fbbc04"/>' +
        '<path d="M16 15.5 24 21.5 32 15.5V22.5L24 28.5 16 22.5z" fill="#ea4335"/><path d="M10 18v15a2 2 0 0 0 2 2h4V22.5z" fill="#4285f4"/><path d="M38 18v15a2 2 0 0 1-2 2h-4V22.5z" fill="#34a853"/>');
    },
    play: function () {
      return icon("#fff", '<path d="M15 11 23.5 24 15 37z" fill="#2196f3"/><path d="M15 11 31 20 23.5 24z" fill="#34a853"/><path d="M15 37 23.5 24 31 28z" fill="#ea4335"/><path d="M31 20 36.5 23c.8.5.8 1.5 0 2L31 28 23.5 24z" fill="#fbbc04"/>');
    },
    clock: function () {
      return icon("url(#gCl)", '<circle cx="24" cy="24" r="14" fill="#f5f5f7"/><path d="M24 24 18.5 13.6" stroke="#111" stroke-width="2.6" stroke-linecap="round"/><path d="M24 24 32.5 28.5" stroke="#7a4cf0" stroke-width="2.2" stroke-linecap="round"/><circle cx="24" cy="24" r="1.8" fill="#111"/>', grad("gCl", "#e0e1e6", "#aeb1b9"));
    },
    cal: function () {
      return icon("#efeff2", '<path d="M24 0C41.5 0 48 6.5 48 13H0C0 6.5 6.5 0 24 0z" fill="#25b8ae"/><circle cx="16" cy="13" r="1.6" fill="#efeff2"/><circle cx="32" cy="13" r="1.6" fill="#efeff2"/><text x="24" y="38" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="19" fill="#111">' + today() + "</text>");
    },
    calc: function () {
      return icon("url(#gCa)", '<circle cx="17" cy="17.5" r="6" fill="#2b2b2f"/><path d="M17 14.5v6M14 17.5h6" stroke="#fff" stroke-width="1.8"/><circle cx="17" cy="31" r="6" fill="#2b2b2f"/><path d="M14 31h6" stroke="#fff" stroke-width="1.8"/><rect x="26" y="11.5" width="12" height="25.5" rx="6" fill="#20b34c"/><path d="M29 22h6M29 26.5h6" stroke="#fff" stroke-width="1.8"/>', grad("gCa", "#dcdde1", "#a7aab2"));
    },
    store: function () {
      return icon("url(#gSt)", '<path d="M14 18.5h20l-1.2 15.2a3 3 0 0 1-3 2.8H18.2a3 3 0 0 1-3-2.8z" fill="#fff"/><path d="M19 19v-2.5a5 5 0 0 1 10 0V19" fill="none" stroke="#fff" stroke-width="2"/><circle cx="19" cy="22" r="1.3" fill="#f0417a"/><circle cx="29" cy="22" r="1.3" fill="#f0417a"/>', grad("gSt", "#ff4b8b", "#e8361f", 1, 1));
    },
    files: function () { return icon("url(#gFi)", '<path d="M11 15.5a2.5 2.5 0 0 1 2.5-2.5h7.2l3 3H34.5A2.5 2.5 0 0 1 37 18.5v13A2.5 2.5 0 0 1 34.5 34h-21A2.5 2.5 0 0 1 11 31.5z" fill="#fff"/>', grad("gFi", "#ffb340", "#f57b12")); },
    notes: function () { return icon("url(#gNo)", '<path d="M15 12h15.5l4 4v20H15z" fill="#fff"/><path d="M30.5 12v4h4" fill="#f4b2ab"/><path d="M13.5 16h3M13.5 21h3M13.5 26h3M13.5 31h3" stroke="#e52b2b" stroke-width="1.6"/>', grad("gNo", "#f5483d", "#cd1e1e")); },
    health: function () { return icon("#fff", '<circle cx="27" cy="14" r="3.2" fill="#1fb46a"/><path d="M13 27l6-6 4 3 6-6M20 34l4-7 6 3" stroke="#1fb46a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); },
    google: function () { return icon("#fff", '<path d="M35 24.3c0-.8-.1-1.6-.2-2.3H24v4.4h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.5z" fill="#4285f4"/><path d="M24 35.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.4 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7h-3.8v3A11.5 11.5 0 0 0 24 35.5z" fill="#34a853"/><path d="M17.6 26.2a6.9 6.9 0 0 1 0-4.4v-3h-3.8a11.5 11.5 0 0 0 0 10.4z" fill="#fbbc04"/><path d="M24 17.1c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 13.8 18.8l3.8 3c.9-2.7 3.4-4.7 6.4-4.7z" fill="#ea4335"/>'); },
    youtube: function () { return icon("#fff", '<rect x="9.5" y="14.5" width="29" height="19.5" rx="5.5" fill="#ff0000"/><path d="M21 19.5v9.5l8.2-4.75z" fill="#fff"/>'); },
    maps: function () { return icon("#fff", '<path d="M24 10a9.5 9.5 0 0 0-9.5 9.5c0 7 9.5 18.5 9.5 18.5s9.5-11.5 9.5-18.5A9.5 9.5 0 0 0 24 10z" fill="#ea4335"/><circle cx="24" cy="19.5" r="3.5" fill="#a52714"/>'); },
    drive: function () { return icon("#fff", '<path d="M19 12h10l9.5 16.5-5 8.5z" fill="#fbbc04"/><path d="M19 12 9.5 28.5l5 8.5L24 20.5z" fill="#34a853"/><path d="M14.5 37h19l5-8.5h-19z" fill="#4285f4"/>'); }
  };
  // 작은 글리프(앱 안 버튼용)
  var I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg>',
    navBack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 6 8.5 12l6 6"/></svg>',
    navHome: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6.5" y="6.5" width="11" height="11" rx="4"/></svg>',
    navRecent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M8 7.5v9M12 7.5v9M16 7.5v9"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.98.98 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>',
    dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5.5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="18.5" r="1.6"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12 2-12 2z"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="17.5" cy="5.5" r="2.4"/><circle cx="6.5" cy="12" r="2.4"/><circle cx="17.5" cy="18.5" r="2.4"/><path d="m8.6 10.8 6.8-4M8.6 13.2l6.8 4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.1a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13M10.5 11v5.5M13.5 11v5.5"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 19h14M7 15l9-9 2.5 2.5-9 9H7z"/></svg>',
    addFriend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10" cy="8.5" r="3.6"/><path d="M3.5 19.5c.6-3.4 3.3-5.3 6.5-5.3 1.7 0 3.2.5 4.3 1.4M18.5 13v6M15.5 16h6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg>',
    clip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M16.5 6.5v9a4.5 4.5 0 0 1-9 0V6a3 3 0 0 1 6 0v9a1.5 1.5 0 0 1-3 0V7"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3.5" width="6" height="11" rx="3" fill="#4285f4"/><path d="M6 11.5a6 6 0 0 0 12 0" fill="none" stroke="#34a853" stroke-width="1.8"/><path d="M12 17.5v3" stroke="#ea4335" stroke-width="1.8"/></svg>',
    gLogo: '<svg viewBox="0 0 48 48"><path d="M35 24.3c0-.8-.1-1.6-.2-2.3H24v4.4h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.5z" fill="#4285f4"/><path d="M24 35.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.4 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7h-3.8v3A11.5 11.5 0 0 0 24 35.5z" fill="#34a853"/><path d="M17.6 26.2a6.9 6.9 0 0 1 0-4.4v-3h-3.8a11.5 11.5 0 0 0 0 10.4z" fill="#fbbc04"/><path d="M24 17.1c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 13.8 18.8l3.8 3c.9-2.7 3.4-4.7 6.4-4.7z" fill="#ea4335"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9.5a13 13 0 0 1 18 0M6 12.8a8.6 8.6 0 0 1 12 0M9 16a4.2 4.2 0 0 1 6 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none"/></svg>',
    bt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m7 7.5 10 9-5 4.5V3l5 4.5-10 9"/></svg>',
    torch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 3h8v4l-2 3v11h-4V10L8 7z"/><path d="M12 13v2"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 15.5v-2l-8-5V3.8a1.5 1.5 0 0 0-3 0v4.7l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z"/></svg>',
    rotate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2"/></svg>',
    sound: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9.5h4l5-4v13l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    data: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20V5M4.5 8.5 8 5l3.5 3.5M16 4v15M12.5 15.5 16 19l3.5-3.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5.5" y="10.5" width="13" height="10" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/></svg>',
    power: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3.5v8M7 6.5a7 7 0 1 0 10 0"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3.5 8.5a2 2 0 0 1 2-2h2.5L9.5 4.5h5L16 6.5h2.5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.8" r="3.6"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="6.5" width="12.5" height="11" rx="2.5"/><path d="m15.5 10.5 5.5-3v9l-5.5-3z"/></svg>',
    rec: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" stroke-linecap="round"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M6 11.5a6 6 0 0 0 9.5 4.8M18 11.5a6 6 0 0 1-.4 2M12 17.5v3M4 4l16 16"/></svg>',
    keypad: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="7" cy="5" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="17" cy="5" r="1.6"/><circle cx="7" cy="10" r="1.6"/><circle cx="12" cy="10" r="1.6"/><circle cx="17" cy="10" r="1.6"/><circle cx="7" cy="15" r="1.6"/><circle cx="12" cy="15" r="1.6"/><circle cx="17" cy="15" r="1.6"/><circle cx="12" cy="20" r="1.6"/></svg>',
    del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M8.5 5.5H20v13H8.5L3 12z"/><path d="m11 9.5 5 5m0-5-5 5"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8.5" r="4"/><path d="M4 20.5c.8-4.3 4-6.7 8-6.7s7.2 2.4 8 6.7z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 4C7 4 3.5 7.2 3.5 11c0 2.4 1.4 4.5 3.6 5.8L6.4 20l3.6-2.2c.6.1 1.3.2 2 .2 5 0 8.5-3.2 8.5-7S17 4 12 4z"/></svg>',
    chatPlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M20.5 11.5c0 4.1-3.8 7.4-8.5 7.4-.9 0-1.8-.1-2.6-.4L5 20.5l1-3.6C4.5 15.5 3.5 13.6 3.5 11.5 3.5 7.4 7.3 4 12 4s8.5 3.4 8.5 7.5z"/><path d="M12 8.5v6M9 11.5h6"/></svg>',
    smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.2a4.4 4.4 0 0 0 7 0"/><circle cx="9.3" cy="10" r=".9" fill="currentColor"/><circle cx="14.7" cy="10" r=".9" fill="currentColor"/></svg>',
    hash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9.5 4 8 20M16 4l-1.5 16M4.5 9h16M3.5 15h16"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><path d="M13.5 13.5h3v3h-3zM17 17h3v3h-3z" fill="currentColor" stroke="none"/></svg>',
    idbadge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.5-1.5 1.7-2.3 3.2-2.3s2.7.8 3.2 2.3M14.5 10h4M14.5 13.5h3"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="3.5" width="14" height="17" rx="2"/><circle cx="12" cy="10" r="2.6"/><path d="M8 17c.6-2 2.1-3 4-3s3.4 1 4 3"/></svg>',
    flipCam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M19 12a7 7 0 0 1-12.5 4.3M5 12a7 7 0 0 1 12.5-4.3"/><path d="M18 4v4h-4M6 20v-4h4"/></svg>',
    flashOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M13 3 6 13.5h5L10 21l7.5-11H12.5z"/><path d="m4 4 16 16"/></svg>',
    timer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="13" r="7.5"/><path d="M12 13V9M10 3h4"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m12 4 2.4 5 5.4.7-4 3.7 1 5.4L12 16.2 7.2 18.8l1-5.4-4-3.7 5.4-.7z"/></svg>',
    tabs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="5" width="14" height="14" rx="3"/><text x="12" y="15.3" font-size="8" text-anchor="middle" fill="currentColor" stroke="none" font-family="Arial">1</text></svg>',
    homeO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5.5v-5.5h-5V20H4z"/></svg>',
    fwd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18.5" cy="12" r="1.8"/></svg>'
  };

  var APPS = {
    phone:    { name: "전화",       ic: IC.phone },
    msg:      { name: "메시지",     ic: IC.msg },
    cam:      { name: "카메라",     ic: IC.cam },
    gallery:  { name: "갤러리",     ic: IC.gallery },
    contacts: { name: "연락처",     ic: IC.contacts },
    kakao:    { name: "카카오톡",   ic: IC.kakao },
    gmail:    { name: "Gmail",      ic: IC.gmail },
    settings: { name: "설정",       ic: IC.settings },
    internet: { name: "인터넷",     ic: IC.internet },
    chrome:   { name: "Chrome",     ic: IC.chrome },
    play:     { name: "Play 스토어", ic: IC.play },
    cal:      { name: "캘린더",     ic: IC.cal },
    calc:     { name: "계산기",     ic: IC.calc },
    clock:    { name: "시계",       ic: IC.clock },
    store:    { name: "Galaxy Store", ic: IC.store },
    files:    { name: "내 파일",    ic: IC.files },
    notes:    { name: "Samsung Notes", ic: IC.notes },
    health:   { name: "Samsung Health", ic: IC.health },
    google:   { name: "Google",     ic: IC.google },
    youtube:  { name: "YouTube",    ic: IC.youtube },
    maps:     { name: "지도",       ic: IC.maps },
    drive:    { name: "Drive",      ic: IC.drive }
  };

  function appIcon(id, noLab) {
    var a = APPS[id];
    return '<button class="app" data-t="app-' + id + '"><span class="ic">' + a.ic() + "</span>" + (noLab ? "" : '<span class="lab">' + a.name + "</span>") + "</button>";
  }
  function icOnly(id) { return '<span class="ic">' + APPS[id].ic() + "</span>"; }
  function folder(name, ids) {
    return '<button class="app" data-t="fold-' + name + '"><span class="ic folder">' + ids.slice(0, 9).map(function (i) { return APPS[i].ic(); }).join("") + '</span><span class="lab">' + name + "</span></button>";
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ampm() { var h = new Date().getHours(); return h < 12 ? "오전" : "오후"; }
  function hm12() { var d = new Date(), h = d.getHours() % 12 || 12; return h + ":" + pad(d.getMinutes()); }
  function nowTime() { return ampm() + " " + hm12(); }
  function nowDate() {
    var d = new Date(), w = "일월화수목금토"[d.getDay()];
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + w + "요일";
  }
  function fmtNum(s) {
    s = s || "";
    if (s.length <= 3) return s;
    if (s.indexOf("02") === 0) return s;
    if (s.length <= 7) return s.slice(0, 3) + "-" + s.slice(3);
    if (s.length === 10) return s.slice(0, 3) + "-" + s.slice(3, 6) + "-" + s.slice(6);
    return s.slice(0, 3) + "-" + s.slice(3, 7) + "-" + s.slice(7);
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // 아래 탐색 막대 색 (화면마다 정함)
  var navTone = "light";

  // 상태 표시줄: 왼쪽 시각, 오른쪽 와이파이·신호·배터리(숫자)
  function sb(dark, st) {
    var wifi = st && st.wifi ? '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 19.5 2 8.6A14.6 14.6 0 0 1 22 8.6z"/></svg>' : "";
    return '<div class="sb' + (dark ? " dark" : "") + '"><span class="sbt">' + nowTime() + '</span><span class="icons">' + wifi +
      '<span class="sig">5G</span><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20h3v-4H3zM8 20h3v-7H8zM13 20h3V9h-3zM18 20h3V4h-3z"/></svg>' +
      '<span class="bat">78</span></span></div>';
  }
  function pic(n, extra) { return '<span class="pic p' + n + '"' + (extra || "") + ">" + (n === 1 ? '<span class="tree"></span>' : "") + "</span>"; }

  // 글자판(연습용 낱말 단추) / 숫자판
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
    if (st.vol != null && st.showVol) h += '<div class="volpop"><span class="vdots">' + I.more + '</span><div class="vbar"><div class="vf" style="height:' + (st.vol * 10) + '%"></div><span class="vi">' + I.speaker + "</span></div></div>";
    if (st.capture) h += '<div class="cap-flash"></div><div class="cap-bar"><span class="mini"></span><span class="cbtns">' + ["⇣", "✎", "⌗", "#", I.share].map(function (x) { return "<i>" + x + "</i>"; }).join("") + "</span></div>";
    if (st.qp) h += qp(st);
    return h;
  }
  // 빠른 설정 창 (One UI 8: 오른쪽 위에서 내리면 나옴)
  function qp(st) {
    var w = !!st.wifi;
    function round(t, ic, on) { return '<button class="qr' + (on ? " on" : "") + '" data-t="' + t + '">' + ic + "</button>"; }
    return '<div class="qp">' + sb(true, st) +
      '<div class="qtop"><span>' + nowDate() + '</span><span class="qti">' + I.edit + I.power + I.gear + "</span></div>" +
      '<div class="qbig"><button class="qpill' + (w ? " on" : "") + '" data-t="q-wifi"><span class="qc">' + I.wifi + '</span><span class="qtx">Wi-Fi<small>' + (w ? "우리집" : "꺼짐") + '</small></span></button>' +
      '<button class="qpill" data-t="q-bt"><span class="qc">' + I.bt + '</span><span class="qtx">블루투스<small>꺼짐</small></span></button></div>' +
      '<div class="qrow">' + round("q-sound", I.sound, true) + round("q-rot", I.rotate, false) + round("q-flash", I.torch, false) + round("q-air", I.plane, false) + "</div>" +
      '<div class="qrow">' + round("q-data", I.data, true) + round("q-loc", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s6.5-6.3 6.5-11a6.5 6.5 0 0 0-13 0c0 4.7 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>', false) + round("q-lock", I.lock, false) + round("q-eye", I.eye, false) + "</div>" +
      '<div class="qslide"><span class="qs-fill">' + I.sun + "</span></div>" +
      '<div class="qmedia"><span>▶ 음악 재생</span><span class="qmo">미디어 출력</span></div></div>';
  }

  var CONTACTS = [
    { id: "son", name: "아들", num: "01012345678", col: "#5b8def" },
    { id: "daughter", name: "딸", num: "01087654321", col: "#e0679a" },
    { id: "sister", name: "큰언니", num: "01022223333", col: "#8b6fd6" },
    { id: "clinic", name: "보건소", num: "0334405555", col: "#2fa36b" }
  ];
  function contactById(id) { for (var i = 0; i < CONTACTS.length; i++) if (CONTACTS[i].id === id) return CONTACTS[i]; return null; }
  function av(c, sz) { return '<span class="av" style="background:' + c + (sz ? ";width:" + sz + "cqw;height:" + sz + "cqw" : "") + '">' + I.person + "</span>"; }

  var S = {};

  // ---- 홈 화면 ----
  S.home = function (st) {
    navTone = "wall";
    return '<div class="home">' + sb(true, st) +
      '<div class="w-clock"><div class="wt"><small>' + ampm() + "</small>" + hm12() + '</div><div class="wd">' + nowDate() + '</div><div class="ww"><span class="sunic"></span>6° <small>화천읍</small></div></div>' +
      '<div class="gbar"><span class="gl">' + I.gLogo + '</span><span class="gph">검색</span><span class="gmic">' + I.mic + "</span></div>" +
      '<div class="apps">' +
      folder("Samsung", ["store", "health", "notes", "files", "cal", "clock", "calc"]) + folder("Google", ["google", "chrome", "youtube", "maps", "drive"]) + appIcon("play") + appIcon("gallery") +
      appIcon("kakao") + appIcon("gmail") + appIcon("contacts") + appIcon("settings") + "</div>" +
      '<div class="pdots"><i class="on"></i><i></i></div>' +
      '<div class="dock">' + ["phone", "msg", "internet", "cam"].map(function (a) { return appIcon(a, true); }).join("") + "</div>" +
      '<div class="pull-zone" data-t="pull"></div><div class="pull-left"></div>' + (st.palmZone ? '<div class="palm-zone" data-t="palm-zone"></div>' : "") + overlays(st) + "</div>";
  };

  // ---- 전화 ----
  S.dialer = function (st) {
    navTone = "light";
    var keys = [["1", "ㅇㅇ"], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], ["*", ""], ["0", "+"], ["#", ""]];
    var who = "";
    CONTACTS.forEach(function (c) { if (c.num === st.dial) who = c.name; });
    return '<div class="dialer">' + sb(false, st) +
      '<div class="dtop"><span></span><span class="ib">' + I.dots + "</span></div>" +
      '<div class="dial-num">' + (fmtNum(st.dial) || "&nbsp;") + '</div><div class="dial-name">' + (who || (st.dial ? "+ 연락처에 추가" : "&nbsp;")) + "</div>" +
      '<div class="keypad">' + keys.map(function (k) {
        var sub = k[0] === "1" ? '<svg viewBox="0 0 24 12" width="4cqw" fill="none" stroke="#888" stroke-width="1.6"><circle cx="7" cy="6" r="3.5"/><circle cx="17" cy="6" r="3.5"/><path d="M7 9.5h10"/></svg>' : (k[1] || "&nbsp;");
        return '<button class="key" data-t="k-' + k[0] + '">' + k[0] + "<small>" + sub + "</small></button>";
      }).join("") + "</div>" +
      '<div class="callrow"><span></span><button class="call-btn" data-t="call">' + I.phone + '</button><span class="delk">' + (st.dial ? I.del : "") + "</span></div>" +
      '<div class="tabs"><span class="on">키패드</span><span>최근기록</span><span>연락처</span></div>' + overlays(st) + "</div>";
  };

  function callOps() {
    return '<div class="ops">' + [[I.rec, "통화 녹음"], [I.video, "영상통화"], [I.bt, "블루투스"], [I.speaker, "스피커"], [I.mute, "내 소리 차단"], [I.keypad, "키패드"]].map(function (o) {
      return '<div><span class="oc">' + o[0] + "</span>" + o[1] + "</div>";
    }).join("") + "</div>";
  }
  S.calling = function (st) {
    navTone = "dark";
    var c = st.callee || { name: "아들", num: "01012345678" };
    return '<div class="callscr">' + sb(true, st) + '<div class="cst">' + (st.callState || "전화 거는 중…") + '</div><div class="who">' + esc(c.name) + '</div><div class="num">휴대전화 ' + fmtNum(c.num) + "</div>" +
      '<div class="bigav">' + I.person + "</div>" + callOps() +
      '<button class="end-btn" data-t="end">' + I.phone + "</button>" + overlays(st) + "</div>";
  };

  S.incoming = function (st) {
    navTone = "dark";
    return '<div class="callscr">' + sb(true, st) + '<div class="cst">수신 전화</div><div class="who">딸</div><div class="num">휴대전화 010-8765-4321</div><div class="bigav">' + I.person + "</div>" +
      '<div class="incoming-row"><div class="answ"><button class="ans-btn green" data-t="answer">' + I.phone + '</button><span class="arrows">› › ›</span></div>' +
      '<div class="answ"><span class="arrows">‹ ‹ ‹</span><button class="ans-btn red" data-t="decline">' + I.phone + "</button></div></div>" +
      '<div class="inc-msg">' + I.chat + " 메시지 보내기</div>" + overlays(st) + "</div>";
  };

  // ---- 연락처 ----
  S.contacts = function (st) {
    navTone = "grey";
    var list = CONTACTS.slice();
    if (st.newContact) list.push({ name: st.newContact, num: st.cNum, col: "#e3833b" });
    list.sort(function (a, b) { return a.name < b.name ? -1 : 1; });
    return '<div class="grey-bg">' + sb(false, st) + '<div class="bigtitle">연락처<small>전화번호가 저장된 연락처 ' + list.length + "개</small></div>" +
      '<div class="actbar"><button class="ib" data-t="c-add" aria-label="연락처 추가">' + I.plus + '</button><button class="ib" data-t="c-search">' + I.search + '</button><span class="ib">' + I.dots + "</span></div>" +
      '<div class="card-group"><div class="row me">' + av("#9aa3ad") + '<span class="main"><span class="nm">내 프로필</span></span></div></div>' +
      '<div class="card-group">' + list.map(function (c) {
        return '<button class="row" data-t="c-' + (c.id || "new") + '">' + av(c.col) + '<span class="main"><span class="nm">' + esc(c.name) + "</span></span></button>";
      }).join("") + "</div>" + overlays(st) + "</div>";
  };

  S.newcontact = function (st) {
    navTone = "light";
    return '<div class="nc">' + sb(false, st) +
      '<div class="nc-where">저장 위치 <b>휴대전화</b> ▾</div>' +
      '<div class="nc-photo">' + I.cam + "</div>" +
      '<div class="nc-card"><button class="nfield' + (st.focus === "name" ? " active" : "") + '" data-t="f-name"><span class="fi">' + I.person + "</span>" + (st.cName ? esc(st.cName) : '<span class="ph">이름</span>') + "</button>" +
      '<button class="nfield' + (st.focus === "num" ? " active" : "") + '" data-t="f-num"><span class="fi">' + I.phone.replace('fill="#fff"', 'fill="currentColor"') + "</span>" + (st.cNum ? fmtNum(st.cNum) : '<span class="ph">전화번호</span>') + '</button>' +
      '<div class="nfield"><span class="fi">✉</span><span class="ph">이메일</span></div></div>' +
      '<div class="nc-more">더보기 ▾</div>' +
      '<div class="botbar"><button data-t="nc-cancel2">취소</button><button data-t="save">저장</button></div>' +
      overlays(st) + "</div>";
  };

  S.contactview = function (st) {
    navTone = "grey";
    return '<div class="grey-bg">' + sb(false, st) +
      '<div class="cv-head">' + av("#e3833b", 24) + '<div class="cvn">' + esc(st.cName) + "</div></div>" +
      '<div class="cv-acts"><span>' + I.phone.replace('fill="#fff"', 'fill="#1fa152"') + '</span><span style="color:#2b7ff6">' + I.chat + '</span><span style="color:#2fa36b">' + I.video + "</span></div>" +
      '<div class="card-group"><div class="row"><span class="main"><span class="nm">' + fmtNum(st.cNum) + '</span><div class="sm">휴대전화</div></span></div></div>' + overlays(st) + "</div>";
  };

  // ---- 메시지 (삼성 메시지) ----
  S.msglist = function (st) {
    navTone = "light";
    var threads = [
      { n: "아들", m: "엄마 저녁 드셨어요?", t: "오후 6:12", c: "#5b8def" },
      { n: "보건소", m: "[Web발신] 독감 예방접종 안내입니다", t: "어제", c: "#2fa36b" },
      { n: "1588-0000", m: "[Web발신] [택배] 오늘 배송 예정입니다", t: "11월 28일", c: "#9aa3ad" }
    ];
    return '<div class="msgapp">' + sb(false, st) + '<div class="bigtitle">메시지<small>읽지 않은 메시지 1개</small></div>' +
      '<div class="actbar"><span class="ib">' + I.search + '</span><span class="ib">' + I.dots + "</span></div>" +
      '<div class="list">' + threads.map(function (x, i) {
        return '<button class="row" data-t="th-' + i + '">' + av(x.c) + '<span class="main"><span class="nm">' + x.n + '</span><div class="sm">' + x.m + '</div></span><span class="side">' + x.t + (i === 0 ? '<b class="badge">1</b>' : "") + "</span></button>";
      }).join("") + "</div>" +
      '<div class="mtabs"><span class="on">대화</span><span>연락처</span></div>' +
      '<button class="fab" data-t="compose" aria-label="새 메시지">' + I.chatPlus + "</button>" + overlays(st) + "</div>";
  };

  S.pickto = function (st) {
    navTone = "light";
    return '<div class="plain">' + sb(false, st) +
      '<div class="appbar"><button class="ib" data-t="pk-back">' + I.back + '</button><span class="title">새 대화</span></div>' +
      '<div class="tofield"><span class="ph">받는 사람: 이름이나 번호 입력</span><span class="tfp">' + I.plus + "</span></div>" +
      '<div class="subhead">연락처</div><div class="list">' + CONTACTS.map(function (c) {
        return '<button class="row" data-t="to-' + c.id + '">' + av(c.col) + '<span class="main"><span class="nm">' + c.name + '</span><div class="sm">' + fmtNum(c.num) + "</div></span></button>";
      }).join("") + "</div>" + overlays(st) + "</div>";
  };

  S.convo = function (st) {
    navTone = "light";
    var msgs = (st.msgs || []).map(function (m) {
      return '<div class="bub ' + (m.me ? "me" : "you") + '">' + (m.img ? pic(m.img, ' style="display:block;width:36cqw;height:26cqw;border-radius:3cqw"') : esc(m.text)) + "</div>";
    }).join("");
    return '<div class="convo">' + sb(false, st) +
      '<div class="appbar cvbar"><button class="ib" data-t="cv-back">' + I.back + '</button><span class="title">' + esc(st.to || "아들") + "<small>" + fmtNum(st.toNum || "01012345678") + '</small></span><span class="ib">' + I.phone.replace('fill="#fff"', 'fill="currentColor"') + '</span><span class="ib">' + I.dots + "</span></div>" +
      '<div class="msgs"><div class="mdate">' + nowDate() + "</div>" + msgs + "</div>" +
      (st.attach ? '<div class="attprev">' + pic(st.attach) + '<span class="attx">✕</span></div>' : "") +
      '<div class="inbar"><button class="plus' + (st.attPanel ? " open" : "") + '" data-t="cv-plus">' + I.plus + '</button><button class="box' + (st.msgText ? " filled" : "") + '" data-t="box">' + (st.msgText ? esc(st.msgText) : "메시지 입력") + '</button><button class="send' + (st.msgText || st.attach ? " on" : "") + '" data-t="send">' + I.send + "<small>" + (st.attach ? "MMS" : "SMS") + "</small></button></div>" +
      (st.attPanel ? attPanel() : "") +
      overlays(st) + "</div>";
  };

  // 입력창 왼쪽 + 를 누르면 아래에 나오는 첨부 창
  function attPanel() {
    var items = [
      ["at-gallery", "갤러리", "#f0f6ff", "#2b7ff6", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="m4 17.5 5-5 4 4 2.5-2.5 4.5 4.5"/></svg>'],
      ["at-cam", "카메라", "#f2f2f2", "#444", I.cam],
      ["at-rec", "음성 녹음", "#fff1ec", "#e8603c", I.rec],
      ["at-loc", "위치", "#eefaf1", "#1fa152", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-6.5-6.6-6.5-11.5a6.5 6.5 0 0 1 13 0C18.5 14.4 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/></svg>'],
      ["at-contact", "연락처", "#f4effd", "#7a55d6", I.book],
      ["at-cal", "일정", "#fff7e6", "#e39a12", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>']
    ];
    return '<div class="attpanel">' + items.map(function (x) {
      return '<button class="att" data-t="' + x[0] + '"><span class="atc" style="background:' + x[2] + ";color:" + x[3] + '">' + x[4] + "</span><span>" + x[1] + "</span></button>";
    }).join("") + "</div>";
  }

  // 메시지에서 갤러리를 고르면 나오는 사진 고르기 화면
  S.msgpick = function (st) {
    navTone = "light";
    var sel = st.pickSel;
    return '<div class="galapp mpick">' + sb(false, st) +
      '<div class="appbar"><button class="ib" data-t="mp-back">' + I.back + '</button><span class="title">' + (sel != null ? "1개 선택됨" : "항목 선택") + "</span></div>" +
      '<div class="gdate">오늘</div><div class="gal-grid">' + [1, 2, 3, 4, 5, 2, 3, 4, 5, 3, 2, 4].map(function (n, i) {
        return '<button class="pic p' + n + (sel === i ? " sel" : "") + '" data-t="mp-' + i + '">' + (n === 1 ? '<span class="tree"></span>' : "") + '<span class="chk">' + (sel === i ? "✓" : "") + "</span></button>";
      }).join("") + "</div>" +
      '<div class="mpbar"><button class="mpdone' + (sel != null ? " on" : "") + '" data-t="mp-done">완료</button></div>' + overlays(st) + "</div>";
  };

  // ---- 카메라·갤러리 ----
  S.cam = function (st) {
    navTone = "dark";
    return '<div class="cam">' + sb(true, st) +
      '<div class="ctop"><span>' + I.gear + "</span><span>" + I.flashOff + "</span><span>" + I.timer + '</span><span class="ratio">3:4</span><span>✧</span></div>' +
      '<div class="view"><span class="tree" style="position:absolute;bottom:30%;left:30%;width:14%;height:34%;background:#2f6b2a;border-radius:50% 50% 10% 10%"></span><div class="zoom"><span>.6</span><b>1x</b><span>2</span></div><div class="flash' + (st.flash ? " go" : "") + '"></div></div>' +
      '<div class="modes"><span>더보기</span><span>인물 사진</span><b>사진</b><span>동영상</span></div>' +
      '<div class="ctrl"><button class="thumb" data-t="thumb">' + (st.photos ? pic(1, ' style="display:block;width:100%;height:100%"') : "") + '</button><button class="shutter" data-t="shutter" aria-label="찍기"></button><button class="flip" data-t="flip">' + I.flipCam + "</button></div>" +
      overlays(st) + "</div>";
  };

  function galList(st) {
    var arr = [];
    if (st.shot) arr.push(6);
    for (var i = 0; i < (st.photos || 0); i++) arr.push(1);
    return arr.concat([2, 3, 4, 5, 2, 3, 4, 5, 3, 2, 4, 5]).slice(0, 15);
  }
  S.gallery = function (st) {
    navTone = "light";
    return '<div class="galapp">' + sb(false, st) + '<div class="galtop"><span class="gtt">사진</span><span class="ib">' + I.search + '</span><span class="ib">' + I.dots + "</span></div>" +
      '<div class="gdate">오늘</div><div class="gal-grid">' + galList(st).map(function (n, i) {
        if (n === 6) return '<button class="pic shot" data-t="g-' + i + '"><span class="shotm"></span></button>';
        return '<button class="pic p' + n + '" data-t="g-' + i + '">' + (n === 1 ? '<span class="tree"></span>' : "") + "</button>";
      }).join("") + "</div>" +
      '<div class="gtabs"><span class="on">사진</span><span>앨범</span><span>스토리</span><span class="ib">' + I.menu + "</span></div>" + overlays(st) + "</div>";
  };

  S.viewer = function (st) {
    navTone = "dark";
    var sheet = "";
    if (st.sheet) {
      sheet = '<div class="dim"></div><div class="sheet"><div class="grab"></div><div class="sh-title">공유</div>' +
        '<div class="sh-people">' + CONTACTS.slice(0, 3).map(function (c) { return '<span>' + av(c.col, 12) + "<i>" + c.name + "</i></span>"; }).join("") + "</div>" +
        '<div class="sh-apps">' +
        [["sh-kakao", "kakao", "카카오톡"], ["sh-msg", "msg", "메시지"], ["sh-gmail", "gmail", "Gmail"], ["sh-near", "drive", "Drive"]].map(function (x) {
          return '<button class="app" data-t="' + x[0] + '">' + icOnly(x[1]) + '<span class="lab">' + x[2] + "</span></button>";
        }).join("") + "</div></div>";
    }
    return '<div class="viewer">' + sb(true, st) + '<div class="vtop"><span class="ib">' + I.back + '</span><span class="vdt">' + nowDate() + '</span><span class="ib">' + I.dots + "</span></div>" + pic(st.viewPic || 1) +
      '<div class="bar"><button data-t="v-heart" aria-label="즐겨찾기">' + I.heart + '</button><button data-t="v-edit" aria-label="편집">' + I.edit + '</button><button data-t="share" aria-label="공유">' + I.share + '</button><button data-t="v-del" aria-label="삭제">' + I.trash + "</button></div>" +
      sheet + overlays(st) + "</div>";
  };

  // ---- 카카오톡 ----
  var KF = [
    { id: "daughter", name: "딸", msg: "엄마 사랑해요", col: "#e0679a" },
    { id: "son", name: "아들", msg: "", col: "#5b8def" },
    { id: "church", name: "교회 권사님", msg: "주일에 뵈어요", col: "#8b6fd6" }
  ];
  function kav(col, sz) { return '<span class="kav" style="background:' + col + (sz ? ";width:" + sz + "cqw;height:" + sz + "cqw" : "") + '">' + I.person + "</span>"; }
  function kkTabs(on) {
    return '<div class="kk-tabs">' + [["kt-friends", I.person, "친구"], ["kt-chats", I.chat, "채팅"], ["kt-now", I.eye, "지금"], ["kt-shop", I.bag, "쇼핑"], ["kt-more", I.more, "더보기"]].map(function (t) {
      return '<button class="' + (t[0] === on ? "on" : "") + '" data-t="' + t[0] + '">' + t[1] + "<span>" + t[2] + "</span></button>";
    }).join("") + "</div>";
  }
  S.kkfriends = function (st) {
    navTone = "light";
    var list = KF.slice();
    if (st.kkNew) list.push({ id: "new", name: st.kkNew, msg: "", col: "#e3833b" });
    var add = "";
    if (st.kkAddMenu) {
      add = '<div class="kkadd">' + '<div class="kk-top"><span class="ib">' + I.back + '</span><span class="title">친구 추가</span></div>' +
        '<div class="kka-row">' + [["ka-qr", I.qr, "QR코드"], ["ka-contact", I.book, "연락처"], ["ka-id", I.idbadge, "ID"]].map(function (x) {
          return '<button data-t="' + x[0] + '"><span class="kac">' + x[1] + "</span>" + x[2] + "</button>";
        }).join("") + "</div>" +
        '<div class="kk-sec">추천친구</div><div class="kk-empty">추천친구가 없습니다.</div></div>';
    }
    return '<div class="kk">' + sb(false, st) +
      '<div class="kk-top"><span class="title">친구</span><button class="ib" data-t="kk-search">' + I.search + '</button><button class="ib" data-t="kk-add" aria-label="친구 추가">' + I.addFriend + '</button><span class="ib">' + I.gear + "</span></div>" +
      '<div class="list"><div class="row kme">' + kav("#a9b4bf", 14) + '<span class="main"><span class="nm">엄마</span><div class="sm">상태메시지를 입력해 주세요</div></span></div>' +
      '<div class="kk-sec">친구 ' + list.length + "</div>" +
      list.map(function (f) {
        return '<button class="row" data-t="kf-' + f.id + '">' + kav(f.col) + '<span class="main"><span class="nm">' + f.name + '</span><div class="sm">' + f.msg + "</div></span></button>";
      }).join("") + "</div>" + kkTabs("kt-friends") + add + overlays(st) + "</div>";
  };

  S.kkprofile = function (st) {
    navTone = "dark";
    return '<div class="kkprof">' + sb(true, st) + '<div class="kp-top"><span class="ib">✕</span><span class="ib">' + I.gear + "</span></div>" +
      '<div class="kp-mid">' + kav("#e0679a", 26) + '<div class="kpn">딸</div><div class="kps">엄마 사랑해요</div></div>' +
      '<div class="kp-acts">' +
      '<button data-t="pf-chat">' + I.chat + "1:1 채팅</button>" +
      '<button data-t="pf-call">' + I.phone.replace('fill="#fff"', 'fill="currentColor"') + "통화하기</button>" +
      '<button data-t="pf-face">' + I.video + "페이스톡</button></div>" +
      overlays(st) + "</div>";
  };

  S.kkroom = function (st) {
    navTone = "light";
    var who = st.kkWho || "딸", first = true;
    var msgs = (st.kmsgs || []).map(function (m) {
      var body = m.img ? pic(m.img, ' style="display:block;width:38cqw;height:28cqw;border-radius:3cqw"') : esc(m.text);
      if (m.me) return '<div class="kline me"><span class="kmeta">' + (st.kkRead ? "" : '<span class="one">1</span>') + '<span class="tm">오후 3:20</span></span><div class="kb me' + (m.img ? " img" : "") + '">' + body + "</div></div>";
      var h = '<div class="kline you">' + (first ? kav("#e0679a", 10) : '<span style="width:10cqw;flex:none"></span>') + '<div class="kcol">' + (first ? '<span class="kwho">' + esc(who) + "</span>" : "") + '<div class="krow"><div class="kb">' + body + '</div><span class="tm">오후 3:21</span></div></div></div>';
      first = false;
      return h;
    }).join("");
    return '<div class="kkroom">' + sb(false, st) +
      '<div class="hdr"><button class="ib" data-t="kr-back">' + I.back + '</button><span class="hn">' + esc(who) + '</span><span class="ib">' + I.search + '</span><span class="ib">' + I.menu + "</span></div>" +
      '<div class="msgs">' + msgs + "</div>" +
      '<div class="inbar"><button class="plus" data-t="kr-plus">' + I.plus + '</button><button class="box' + (st.msgText ? " filled" : "") + '" data-t="box">' + (st.msgText ? esc(st.msgText) : "") + '</button><span class="kemo">' + I.smile + '</span><button class="send' + (st.msgText ? " on" : "") + '" data-t="send">' + (st.msgText ? I.send : I.hash) + "</button></div>" +
      overlays(st) + "</div>";
  };

  S.kkpick = function (st) {
    navTone = "light";
    return '<div class="plain">' + sb(false, st) +
      '<div class="appbar"><button class="ib" data-t="kp-x">✕</button><span class="title">공유 대상 선택 <b class="kcnt">' + (st.kkSel ? 1 : "") + '</b></span><button class="kok' + (st.kkSel ? " on" : "") + '" data-t="kp-ok">확인</button></div>' +
      '<div class="kktabs2"><span class="on">친구</span><span>채팅방</span></div>' +
      '<div class="list">' + KF.map(function (f) {
        var on = st.kkSel === f.id;
        return '<button class="row" data-t="kp-' + f.id + '">' + kav(f.col) + '<span class="main"><span class="nm">' + f.name + '</span></span><span class="kchk' + (on ? " on" : "") + '">' + (on ? "✓" : "") + "</span></button>";
      }).join("") + "</div>" + overlays(st) + "</div>";
  };

  S.kkaddform = function (st) {
    navTone = "light";
    var ready = st.cName && st.cNum && st.cNum.length >= 10;
    return '<div class="kk">' + sb(false, st) +
      '<div class="kk-top"><span class="ib">' + I.back + '</span><span class="title">친구 추가</span></div>' +
      '<div class="dim" style="z-index:1"></div><div class="kdlg"><div class="kdh"><span>연락처로 친구 추가</span><button class="ib" data-t="kf-x">✕</button></div>' +
      '<button class="kfield' + (st.focus === "name" ? " active" : "") + '" data-t="f-name">' + (st.cName ? esc(st.cName) : '<span class="ph">친구 이름</span>') + '<span class="kcount">' + (st.cName ? st.cName.length : 0) + "/20</span></button>" +
      '<button class="kfield' + (st.focus === "num" ? " active" : "") + '" data-t="f-num"><span class="kcc">+82 ▾</span>' + (st.cNum ? fmtNum(st.cNum) : '<span class="ph">전화번호</span>') + "</button>" +
      '<button class="kaddok' + (ready ? " on" : "") + '" data-t="kk-addok">친구 추가</button></div>' +
      overlays(st) + "</div>";
  };

  // ---- Gmail ----
  S.gminbox = function (st) {
    navTone = "light";
    var mails = [["보건소", "건강검진 결과 안내", "#2fa36b", "오후 2:10"], ["아들", "가족사진 보내요", "#5b8def", "오전 9:41"], ["은행", "이번 달 거래 내역", "#9aa3ad", "11월 29일"]];
    return '<div class="gm">' + sb(false, st) + '<div class="search"><span class="ib">' + I.menu + '</span><span class="sph">메일 검색</span><span class="gav">엄</span></div><div class="glab">기본</div>' +
      '<div class="list">' + mails.map(function (m, i) {
        return '<button class="row" data-t="ml-' + i + '"><span class="av ltr" style="background:' + m[2] + '">' + m[0][0] + '</span><span class="main"><span class="nm">' + m[0] + '</span><div class="sm">' + m[1] + '</div></span><span class="side">' + m[3] + "<br>☆</span></button>";
      }).join("") + "</div>" +
      '<button class="compose" data-t="compose">' + I.pen + " 편지쓰기</button>" +
      '<div class="gtabs2"><span class="on">✉<i>메일</i></span><span>▢<i>Meet</i></span></div>' + overlays(st) + "</div>";
  };

  S.gmcompose = function (st) {
    navTone = "light";
    function f(key, lab, ph) {
      return '<button class="mfield' + (key === "body" ? " mbody" : "") + '" data-t="f-' + key + '">' + (lab ? '<span class="k">' + lab + "</span>" : "") +
        (st["m_" + key] ? "<span>" + esc(st["m_" + key]) + "</span>" : '<span class="ph">' + ph + "</span>") + "</button>";
    }
    return '<div class="gm">' + sb(false, st) +
      '<div class="appbar"><button class="ib" data-t="gc-back">' + I.back + '</button><span class="title">편지쓰기</span><button class="ib" data-t="g-attach">' + I.clip + '</button><button class="ib gsend" data-t="send" aria-label="보내기">' + I.send + '</button><span class="ib">' + I.dots + "</span></div>" +
      '<div class="mfield"><span class="k">보낸사람</span><span>mom1958@gmail.com</span></div>' +
      f("to", "받는사람", "") + f("sub", "", "제목") + f("body", "", "이메일 작성") + overlays(st) + "</div>";
  };

  // ---- 설정 ----
  function sic(col, glyph) { return '<span class="sic" style="background:' + col + '">' + glyph + "</span>"; }
  function setRow(t, ic, nm, sm) {
    return '<button class="row" data-t="' + t + '">' + ic + '<span class="main"><span class="nm">' + nm + "</span>" + (sm ? '<div class="sm">' + sm + "</div>" : "") + "</span></button>";
  }
  var SICON = {
    conn: sic("#3e7bf6", I.wifi), dev: sic("#20b26b", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="11" height="14" rx="2"/><rect x="13" y="9" width="7" height="10" rx="1.5"/></svg>'),
    sound: sic("#9b5cf0", I.sound), noti: sic("#f26a3d", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a6 6 0 0 0-6 6v4.5L4.5 16v1h15v-1L18 13.5V9a6 6 0 0 0-6-6zM9.5 18.5a2.5 2.5 0 0 0 5 0z"/></svg>'),
    display: sic("#3dbb4c", I.sun), bat: sic("#2fb15a", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="4.5" width="10" height="16" rx="2"/><path d="M10 3h4M9.5 14h5v4h-5z" fill="currentColor"/></svg>'),
    wall: sic("#e2558f", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m4.5 16 4.5-4.5 3.5 3.5 2.5-2.5 4.5 4.5"/><circle cx="15.5" cy="8.5" r="1.5"/></svg>'),
    theme: sic("#b55cf0", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 4h12v7H6zM12 11v3M10.5 14h3v6h-3z"/></svg>'),
    home: sic("#3e7bf6", I.homeO), lock: sic("#2f9be0", I.lock),
    useful: sic("#f6a019", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>'),
    acc: sic("#20a96b", I.person), info: sic("#8a8d96", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.5v.5"/></svg>')
  };
  S.settings = function (st) {
    navTone = "grey";
    return '<div class="set">' + sb(false, st) + '<div class="bigtitle">설정</div><div class="actbar"><span class="ib">' + I.search + "</span></div>" +
      '<div class="card-group"><div class="row acct">' + av("#9aa3ad", 12) + '<span class="main"><span class="nm">Samsung 계정</span><div class="sm">프로필 · 앱 · 백업</div></span></div></div>' +
      '<div class="card-group">' + setRow("s-conn", SICON.conn, "연결", "Wi-Fi · 블루투스 · SIM 관리") + setRow("s-dev", SICON.dev, "연결된 기기", "Quick Share · Android Auto") + "</div>" +
      '<div class="card-group">' + setRow("s-sound", SICON.sound, "소리 및 진동", "소리 모드 · 벨소리") + setRow("s-noti", SICON.noti, "알림", "상태 표시줄 · 방해 금지") + "</div>" +
      '<div class="card-group">' + setRow("s-display", SICON.display, "디스플레이", "밝기 · 눈 보호 모드 · 탐색 바") + setRow("s-bat", SICON.bat, "배터리", "절전 · 충전") +
      setRow("s-wall", SICON.wall, "배경화면 및 스타일", "배경화면 · 색상 팔레트") + setRow("s-home", SICON.home, "홈 화면", "레이아웃 · 앱 아이콘 배지") + "</div>" +
      '<div class="card-group">' + setRow("s-useful", SICON.useful, "유용한 기능", "모션 및 제스처 · 한 손 조작 모드") + setRow("s-acc", SICON.acc, "접근성", "보기 · 듣기") + "</div>" +
      overlays(st) + "</div>";
  };
  function sub(title, backT) {
    return '<div class="appbar"><button class="ib" data-t="' + backT + '">' + I.back + '</button><span class="title">' + title + '</span><span class="ib">' + I.search + "</span></div>";
  }
  S.display = function (st) {
    navTone = "grey";
    return '<div class="set">' + sb(false, st) + sub("디스플레이", "d-back") +
      '<div class="card-group"><div class="ldmode"><button class="on" data-t="d-light"><span class="lm l"></span>라이트<i class="rad on"></i></button><button data-t="d-dark"><span class="lm d"></span>다크<i class="rad"></i></button></div>' +
      '<div class="row"><span class="main"><span class="nm">다크 모드 설정</span></span></div></div>' +
      '<div class="card-group"><div class="slider-box"><div class="lab">밝기</div><div class="oslider"><div class="ofill" style="width:62%"></div></div></div>' +
      '<div class="row"><span class="main"><span class="nm">밝기 최적화</span></span><span class="toggle on"></span></div></div>' +
      '<div class="card-group">' + setRow("s-font", "", "글자 크기와 스타일", "") + setRow("d-zoom", "", "화면 크게/작게", "") + "</div>" +
      overlays(st) + "</div>";
  };
  S.font = function (st) {
    navTone = "grey";
    var lv = st.font || 3, sz = 3.2 + lv * 0.55, pct = lv / 8 * 100;
    return '<div class="set">' + sb(false, st) + sub("글자 크기와 스타일", "fo-back") +
      '<div class="preview-text" style="font-size:' + sz + 'cqw">안녕하세요.<br>글자가 이만큼 커져요.</div>' +
      '<div class="card-group"><div class="row"><span class="main"><span class="nm">글꼴 스타일</span><div class="sm blue">기본</div></span></div>' +
      '<div class="row"><span class="main"><span class="nm">굵은 글씨</span></span><span class="toggle"></span></div>' +
      '<div class="slider-box"><div class="lab">글자 크기</div><div class="fslider"><span class="ga s">가</span><div class="otrack"><div class="ofill" style="width:' + pct + '%"></div><span class="knob" style="left:' + pct + '%"></span><button class="tgo" data-t="f-plus" style="left:' + pct + '%" aria-label="더 크게"></button>' +
      '</div><span class="ga b">가</span></div><button class="fminus" data-t="f-minus" aria-hidden="true"></button></div></div>' + overlays(st) + "</div>";
  };
  S.sound = function (st) {
    navTone = "grey";
    return '<div class="set">' + sb(false, st) + sub("소리 및 진동", "so-back") +
      '<div class="card-group"><div class="smode"><span class="on"><i>' + I.sound + "</i>소리</span><span><i>≋</i>진동</span><span><i>" + I.mute + "</i>무음</span></div></div>" +
      '<div class="card-group">' + setRow("so-ring", "", "벨소리", "Over the Horizon") + setRow("so-noti", "", "알림 소리", "Spaceline") + setRow("so-vol", "", "음량", "") + "</div>" +
      '<div class="card-group">' + setRow("so-vib", "", "전화 진동 패턴", "Basic call") + "</div>" + overlays(st) + "</div>";
  };
  function volRow(lab, ic, v, t) {
    var pct = v * 10;
    return '<div class="vrow"><span class="vic">' + ic + '</span><span class="vlab">' + lab + '</span><div class="otrack">' +
      '<div class="ofill" style="width:' + pct + '%"></div><span class="knob" style="left:' + pct + '%"></span>' + (t ? '<button class="tgo" data-t="' + t + '" style="left:' + pct + '%" aria-label="키우기"></button>' : "") + "</div></div>";
  }
  S.volume = function (st) {
    navTone = "grey";
    var lv = st.ring == null ? 3 : st.ring;
    return '<div class="set">' + sb(false, st) + sub("음량", "vo-back") +
      '<div class="card-group vcard">' + volRow("벨소리", I.phone.replace('fill="#fff"', 'fill="currentColor"'), lv, "r-plus") + volRow("알림", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a6 6 0 0 0-6 6v4.5L4.5 16v1h15v-1L18 13.5V9a6 6 0 0 0-6-6zM9.5 18.5a2.5 2.5 0 0 0 5 0z"/></svg>', 5) +
      volRow("미디어", '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5V6l11-2.5v11.3"/><circle cx="6.5" cy="17.5" r="2.7"/><circle cx="17.5" cy="15" r="2.7"/></svg>', 5) + volRow("시스템", I.gear, 4) + "</div>" +
      '<div class="card-group"><div class="row"><span class="main"><span class="nm">음량 버튼으로 미디어 조절</span></span><span class="toggle on"></span></div></div>' + overlays(st) + "</div>";
  };
  S.useful = function (st) {
    navTone = "grey";
    return '<div class="set">' + sb(false, st) + sub("모션 및 제스처", "u-back") +
      '<div class="card-group"><button class="row" data-t="u-palm"><span class="main"><span class="nm">손으로 밀어서 캡처</span><div class="sm">손 옆면으로 화면을 쓸면 찍혀요</div></span><span class="toggle' + (st.palm ? " on" : "") + '"></span></button></div>' + overlays(st) + "</div>";
  };

  // ---- 인터넷 (삼성 인터넷) ----
  S.browser = function (st) {
    navTone = "light";
    var page = st.page === "weather"
      ? '<h3>오늘 날씨</h3><div style="font-size:12cqw">☀ 6°</div><div>강원 화천 · 맑음<br>낮 최고 9° / 아침 최저 -4°</div>'
      : '<div class="sbig">' + I.gLogo + '</div><div class="ssearch">검색어 또는 URL 입력</div><div class="quick">' +
        '<button class="qa" data-t="link-weather"><span style="background:#ffb300">☀</span>오늘 날씨 보기</button><button class="qa" data-t="link-news"><span style="background:#3e7bf6">N</span>뉴스</button><button class="qa"><span style="background:#ff0000">▶</span>YouTube</button></div>';
    return '<div class="browser">' + sb(false, st) + '<div class="url"><span class="ib">' + I.homeO + '</span><span class="ut">' + (st.page === "weather" ? "🔒 weather.example.kr" : "검색어 또는 URL 입력") + "</span></div><div class=\"webpage\">" + page + "</div>" +
      '<div class="btool"><span>' + I.back + '</span><span>' + I.fwd + '</span><span>' + I.homeO + "</span><span>" + I.star + "</span><span>" + I.tabs + "</span><span>" + I.menu + "</span></div>" + overlays(st) + "</div>";
  };

  S.recents = function (st) {
    navTone = "dark";
    var cards = st.closed ? '<div class="noapps">최근 사용한 앱이 없습니다.</div>' :
      [["internet", "인터넷"], ["kakao", "카카오톡"], ["cam", "카메라"]].map(function (a, i) {
        return '<div class="rcw' + (i === 1 ? " mid" : "") + '"><div class="rlab">' + icOnly(a[0]) + "<span>" + a[1] + '</span></div><div class="rc" data-t="rc-' + a[0] + '"><div class="rb r-' + a[0] + '"></div></div></div>';
      }).join("");
    return '<div class="recents">' + sb(true, st) + '<div class="cards">' + cards + "</div>" +
      '<button class="closeall" data-t="closeall">모두 닫기</button>' + overlays(st) + "</div>";
  };

  // ---- 폰 전체 틀: 옆 단추 + 화면 + 화면 안 아래 탐색 막대(최근 앱 · 홈 · 뒤로) ----
  function frame(inner, opts) {
    opts = opts || {};
    var hw = opts.noHw ? "" :
      '<button class="hw vup" data-t="hw-vup" aria-label="소리 키우기"></button>' +
      '<button class="hw vdown" data-t="hw-vdown" aria-label="소리 줄이기"></button>' +
      '<button class="hw power" data-t="hw-power" aria-label="전원"></button>' +
      '<span class="hw-label" style="top:22%">소리 ＋</span><span class="hw-label" style="top:30.5%">소리 －</span><span class="hw-label" style="top:43%">전원</span>';
    var nav = opts.noNav ? "" :
      '<div class="navbar nav-' + navTone + '"><button data-t="nav-recent" aria-label="최근 앱">' + I.navRecent + '</button><button data-t="nav-home" aria-label="홈">' + I.navHome + '</button><button data-t="nav-back" aria-label="뒤로">' + I.navBack + "</button></div>";
    return '<div class="phone">' + hw + '<div class="screen' + (navTone === "wall" ? " wall" : "") + (opts.noNav ? " nonav" : "") + '"><div class="body">' + inner + "</div>" + nav + '<span class="punch"></span></div></div>';
  }

  window.Phone = {
    screens: S, frame: frame, icons: I, apps: APPS, appIcon: appIcon, icOnly: icOnly,
    contacts: CONTACTS, contactById: contactById, fmtNum: fmtNum, esc: esc,
    render: function (name, st) { var fn = S[name]; return fn ? fn(st) : '<div style="padding:20px">화면 없음: ' + name + "</div>"; }
  };
})();
