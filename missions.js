/* 연습 미션 목록. 한 단계(step):
   scr  : 보여 줄 화면 이름 (phone.js)
   set  : 화면을 그리기 전에 상태에 넣을 값
   t    : 눌러야 할 곳(data-t)
   type : "tap"(기본) | "type"(숫자를 차례로) | "combo"(두 단추 함께) | "swipe"(밀기) | "info"(설명만, [다음])
   say  : 큰 글씨 안내, tip: 작은 도움말
   after: 맞게 눌렀을 때 상태 바꾸기, wait: 다음 단계까지 기다리는 시간(ms) */
(function () {
  "use strict";

  function chipStep(scr, field, chips, ans, say, tip) {
    return {
      scr: scr, set: { kbd: "chips", chips: chips, focus: field }, t: "chip-" + chips.indexOf(ans), say: say, tip: tip,
      after: function (st) { st[field === "name" ? "cName" : field] = ans; st.kbd = null; }
    };
  }

  var M = [
    {
      id: "call", no: 1, icon: "📞", title: "전화 걸기", sub: "번호를 눌러 아들에게 전화해요",
      steps: [
        { scr: "home", set: { dial: "" }, t: "app-phone", say: "<b>초록색 전화</b>(수화기 그림)를 눌러 보세요.", tip: "화면 맨 아래 줄, 왼쪽 첫째예요." },
        { scr: "dialer", type: "type", keys: "01012345678", into: "dial", t: "k-", say: "아들 번호 <b>010-1234-5678</b>을 차례로 눌러 보세요.", tip: "잘못 눌러도 괜찮아요. 알맞은 숫자만 들어가요." },
        { scr: "dialer", t: "call", say: "번호를 다 눌렀어요. 숫자 아래 <b>초록색 동그라미</b>를 누르면 전화가 걸려요.",
          after: function (st) { st.callee = { name: "아들", num: "01012345678" }; } },
        { scr: "calling", set: { callState: "통화 중 00:15" }, t: "end", say: "아들과 이야기를 다 했으면 <b>빨간 동그라미</b>를 눌러 끊어요.", tip: "빨간색 = 끊기, 초록색 = 걸기·받기", wait: 900,
          after: function (st) { st.callState = "통화 끝"; } }
      ]
    },
    {
      id: "answer", no: 1, icon: "📲", title: "전화 받기", sub: "걸려 온 전화를 받고 끊어요",
      steps: [
        { scr: "incoming", type: "swipe", dir: "right", t: "answer", say: "딸에게서 전화가 왔어요! 왼쪽 <b>초록색 동그라미</b>를 손가락으로 누른 채 <b>오른쪽으로 쭉</b> 밀어 보세요.", tip: "안 받으려면 오른쪽 빨간 동그라미를 왼쪽으로 밀어요." },
        { scr: "calling", set: { callee: { name: "딸", num: "01087654321" }, callState: "통화 중 00:03" }, t: "end", say: "전화를 받았어요. 이야기를 다 하면 <b>빨간 동그라미</b>를 눌러 끊어요.", wait: 900,
          after: function (st) { st.callState = "통화 끝"; } }
      ]
    },
    {
      id: "contact", no: 2, icon: "📒", title: "전화번호 저장하기", sub: "새 번호를 연락처에 넣어요",
      steps: [
        { scr: "home", t: "app-contacts", say: "빨간 바탕에 하얀 사람 모양 <b>연락처</b>를 눌러요.", tip: "진짜 폰 첫 화면에 없으면, 화면을 아래에서 위로 쓸어 올려 '앱스 화면'에서 찾아요." },
        { scr: "contacts", t: "c-add", say: "새 번호를 넣으려면 오른쪽 위의 <b>＋(더하기)</b>를 눌러요." },
        { scr: "newcontact", t: "f-name", say: "<b>이름</b> 칸을 눌러요." },
        chipStep("newcontact", "name", ["병원", "미용실", "시장"], "미용실", "자판이 나왔어요. 오늘은 <b>미용실</b>을 눌러요.", "진짜 폰에서는 자판으로 한 글자씩 눌러요."),
        { scr: "newcontact", t: "f-num", say: "이제 <b>전화번호</b> 칸을 눌러요.", after: function (st) { st.cNum = ""; } },
        { scr: "newcontact", set: { kbd: "num", focus: "num" }, type: "type", keys: "0334421234", into: "cNum", t: "k-", say: "미용실 번호 <b>033-442-1234</b>를 차례로 눌러요.", after: function (st) { st.kbd = null; } },
        { scr: "newcontact", set: { focus: null }, t: "save", say: "다 썼으면 맨 아래 오른쪽 <b>저장</b>을 눌러요.", after: function (st) { st.newContact = st.cName; } },
        { scr: "contactview", type: "info", say: "저장되었어요! 이제 연락처에서 <b>미용실</b>을 찾아 바로 전화할 수 있어요." }
      ]
    },
    {
      id: "sms", no: 3, icon: "✉️", title: "문자 보내기", sub: "메시지 앱으로 아들에게 문자",
      steps: [
        { scr: "home", t: "app-msg", say: "파란 바탕에 하얀 말풍선(점 세 개) <b>메시지</b>를 눌러요.", tip: "맨 아래 줄 왼쪽 둘째예요. 노란 카카오톡과 달라요." },
        { scr: "msglist", t: "compose", say: "새 문자를 쓰려면 오른쪽 아래 <b>파란 동그라미</b>(말풍선에 ＋)를 눌러요." },
        { scr: "pickto", t: "to-son", say: "받는 사람 <b>아들</b>을 눌러요.", after: function (st) { st.to = "아들"; st.toNum = "01012345678"; st.msgs = [{ me: false, text: "엄마 저녁 드셨어요?" }]; } },
        { scr: "convo", t: "box", say: "아래 <b>메시지 입력</b> 칸을 눌러요." },
        { scr: "convo", set: { kbd: "chips", chips: ["사랑해", "밥 먹었니?", "고마워"] }, t: "chip-1", say: "자판이 나왔어요. <b>밥 먹었니?</b>를 눌러요.", after: function (st) { st.msgText = "밥 먹었니?"; st.kbd = null; } },
        { scr: "convo", t: "send", say: "오른쪽 <b>보내기</b>(종이비행기, 아래에 SMS) 단추를 눌러요.", wait: 1200,
          after: function (st) { st.msgs.push({ me: true, text: st.msgText }); st.msgText = ""; } }
      ]
    },
    {
      id: "photo", no: 4, icon: "📷", title: "사진 찍고 보기", sub: "찰칵 찍고 갤러리에서 봐요",
      steps: [
        { scr: "home", set: { photos: 0 }, t: "app-cam", say: "회색 바탕에 검은 렌즈 <b>카메라</b>를 눌러요.", tip: "맨 아래 줄 오른쪽 끝이에요." },
        { scr: "cam", t: "shutter", say: "가운데 <b>하얀 큰 동그라미</b>를 누르면 찰칵! 사진이 찍혀요.", wait: 700,
          after: function (st) { st.photos = 1; st.flash = true; } },
        { scr: "cam", set: { flash: false }, t: "thumb", say: "왼쪽 아래 <b>작은 동그라미</b>를 누르면 방금 찍은 사진이 보여요." },
        { scr: "viewer", set: { viewPic: 1 }, t: "nav-home", say: "사진이 잘 찍혔지요? 이제 맨 아래 가운데 <b>홈 단추( ▢ )</b>를 눌러 처음 화면으로 가요." },
        { scr: "home", t: "app-gallery", say: "찍은 사진은 모두 <b>갤러리</b>(분홍·주황 바탕 하얀 꽃)에 모여 있어요. 눌러 보세요." },
        { scr: "gallery", t: "g-0", say: "맨 앞의 사진이 방금 찍은 것이에요. 눌러 보세요." },
        { scr: "viewer", type: "info", say: "잘하셨어요! 다른 사진을 보려면 사진을 <b>옆으로</b> 밀면 돼요." }
      ]
    },
    {
      id: "sendphoto", no: 5, icon: "🖼️", title: "사진 보내기", sub: "갤러리 사진을 카톡·문자로",
      steps: [
        { scr: "home", set: { photos: 1 }, t: "app-gallery", say: "분홍·주황 바탕 하얀 꽃 <b>갤러리</b>를 눌러요." },
        { scr: "gallery", t: "g-0", say: "보낼 사진(맨 앞 사진)을 눌러요." },
        { scr: "viewer", set: { viewPic: 1 }, t: "share", say: "아래 줄 셋째 <b>공유</b>(점 세 개가 선으로 이어진 그림)를 눌러요.", tip: "공유 = 남에게 보내기. 사진을 한 번 톡 누르면 아래 단추들이 나와요." },
        { scr: "viewer", set: { sheet: true }, t: "sh-kakao", say: "보낼 곳을 고르는 창이 나왔어요. 노란 <b>카카오톡</b>을 눌러요.", tip: "문자로 보내려면 여기서 파란 '메시지'를 고르면 돼요." },
        { scr: "kkpick", set: { sheet: false, kkSel: null }, t: "kp-daughter", say: "보낼 사람 <b>딸</b>을 눌러요.", after: function (st) { st.kkSel = "daughter"; } },
        { scr: "kkpick", t: "kp-ok", say: "위쪽 오른쪽 <b>확인</b>을 눌러요.", after: function (st) { st.kkWho = "딸"; st.kmsgs = [{ me: false, text: "엄마 사진 보내 주세요" }, { me: true, img: 1 }]; } },
        { scr: "kkroom", type: "info", say: "사진이 딸에게 갔어요! 문자로 보낼 때도 순서는 똑같아요: <b>갤러리 → 사진 → 공유 → 메시지</b>." }
      ]
    },
    {
      id: "kakao", no: 6, icon: "💛", title: "카카오톡 보내기", sub: "노란 카톡으로 딸에게",
      steps: [
        { scr: "home", t: "app-kakao", say: "<b>노란색 카카오톡</b>(갈색 말풍선에 TALK)을 눌러요.", tip: "카톡은 노란 앱, 문자는 파란 앱이에요." },
        { scr: "kkfriends", t: "kf-daughter", say: "친구 목록에서 <b>딸</b>을 눌러요." },
        { scr: "kkprofile", t: "pf-chat", say: "아래 왼쪽 <b>1:1 채팅</b>(말풍선)을 눌러요." },
        { scr: "kkroom", set: { kkWho: "딸", kmsgs: [{ me: false, text: "엄마 뭐 하세요?" }], kkRead: false }, t: "box", say: "아래 하얀 <b>글 쓰는 칸</b>을 눌러요." },
        { scr: "kkroom", set: { kbd: "chips", chips: ["사랑해", "보고 싶다", "잘 자"] }, t: "chip-1", say: "<b>보고 싶다</b>를 눌러요.", after: function (st) { st.msgText = "보고 싶다"; st.kbd = null; } },
        { scr: "kkroom", t: "send", say: "글을 쓰면 오른쪽 단추가 <b>노랗게</b> 바뀌어요. 그 <b>보내기</b>를 눌러요.", after: function (st) { st.kmsgs.push({ me: true, text: st.msgText }); st.msgText = ""; } },
        { scr: "kkroom", type: "info", say: "보냈어요! 옆에 노란 숫자 <b>1</b>이 보이지요? 딸이 <b>아직 안 읽었다</b>는 뜻이에요. 읽으면 사라져요." },
        { scr: "kkroom", set: { kkRead: true }, type: "info", say: "딸이 읽어서 <b>1</b>이 없어졌어요.", before: function (st) { st.kmsgs.push({ me: false, text: "저도요 엄마 ❤" }); } }
      ]
    },
    {
      id: "kkadd", no: 7, icon: "🤝", title: "카톡 친구 추가", sub: "전화번호로 친구 넣기",
      steps: [
        { scr: "home", t: "app-kakao", say: "<b>노란색 카카오톡</b>(TALK)을 눌러요." },
        { scr: "kkfriends", t: "kk-add", say: "위쪽 오른쪽 <b>사람 옆에 ＋</b> 모양(친구 추가)을 눌러요. 돋보기 바로 옆이에요." },
        { scr: "kkfriends", set: { kkAddMenu: true }, t: "ka-contact", say: "가운데 <b>연락처</b>(연락처로 추가)를 눌러요." },
        { scr: "kkaddform", set: { kkAddMenu: false, cName: "", cNum: "" }, t: "f-name", say: "<b>친구 이름</b> 칸을 눌러요." },
        chipStep("kkaddform", "name", ["동생", "이웃", "친구"], "동생", "<b>동생</b>을 눌러요."),
        { scr: "kkaddform", t: "f-num", say: "<b>전화번호</b> 칸을 눌러요." },
        { scr: "kkaddform", set: { kbd: "num", focus: "num" }, type: "type", keys: "01098765432", into: "cNum", t: "k-", say: "동생 번호 <b>010-9876-5432</b>를 차례로 눌러요.", after: function (st) { st.kbd = null; st.focus = null; } },
        { scr: "kkaddform", t: "kk-addok", say: "노랗게 바뀐 <b>친구 추가</b>를 눌러요.", after: function (st) { st.kkNew = st.cName; } },
        { scr: "kkfriends", type: "info", say: "친구 목록에 <b>동생</b>이 생겼어요! 이제 동생과 카톡을 할 수 있어요." }
      ]
    },
    {
      id: "gmail", no: 8, icon: "📧", title: "메일 보내기", sub: "Gmail(지메일)로 편지 쓰기",
      steps: [
        { scr: "home", t: "app-gmail", say: "하얀 바탕에 색깔 M자 <b>Gmail</b>(지메일, 전자 편지)을 눌러요.", tip: "진짜 폰에서는 'Google' 폴더 안에 들어 있을 수도 있어요." },
        { scr: "gminbox", t: "compose", say: "오른쪽 아래 하늘색 <b>편지쓰기</b>를 눌러요." },
        { scr: "gmcompose", t: "f-to", say: "<b>받는사람</b> 칸을 눌러요." },
        { scr: "gmcompose", set: { kbd: "chips", chips: ["son@example.com", "daughter@example.com"] }, t: "chip-0", say: "아들 메일 주소 <b>son@example.com</b>을 눌러요.", tip: "@ 는 '골뱅이'라고 읽어요. 메일 주소에는 꼭 들어가요.",
          after: function (st) { st.m_to = "son@example.com"; st.kbd = null; } },
        { scr: "gmcompose", t: "f-sub", say: "<b>제목</b> 칸을 눌러요." },
        { scr: "gmcompose", set: { kbd: "chips", chips: ["안부 전해요", "사진 보내요"] }, t: "chip-0", say: "<b>안부 전해요</b>를 눌러요.", after: function (st) { st.m_sub = "안부 전해요"; st.kbd = null; } },
        { scr: "gmcompose", t: "f-body", say: "아래 넓은 <b>이메일 작성</b> 칸을 눌러요." },
        { scr: "gmcompose", set: { kbd: "chips", chips: ["잘 지내지? 엄마가.", "밥 잘 챙겨 먹어라."] }, t: "chip-0", say: "<b>잘 지내지? 엄마가.</b>를 눌러요.", after: function (st) { st.m_body = "잘 지내지? 엄마가."; st.kbd = null; } },
        { scr: "gmcompose", t: "send", say: "위쪽 오른쪽 <b>보내기</b>(종이비행기, 클립 옆)를 눌러요.", wait: 1300, after: function (st) { st.toast = "보냄"; } }
      ]
    },
    {
      id: "capture", no: 9, icon: "📸", title: "화면 캡처", sub: "지금 화면을 사진으로 찍기",
      steps: [
        { scr: "home", type: "info", say: "<b>캡처</b>(화면 찍기)는 지금 폰에 보이는 화면을 그대로 사진으로 남기는 거예요.", tip: "카톡 내용·주소 같은 걸 남길 때 좋아요." },
        { scr: "home", type: "combo", t: ["hw-power", "hw-vdown"], say: "폰 <b>오른쪽 옆면</b>의 <b>전원 단추</b>와 <b>소리 줄이기(－) 단추</b>를 <b>동시에</b> 짧게 눌러요.", tip: "이 연습 폰에서는 하나 누르고 2초 안에 다른 하나를 눌러도 돼요.", wait: 1500,
          after: function (st) { st.capture = true; st.shot = true; } },
        { scr: "home", set: { capture: false, palmZone: true }, type: "swipe", dir: "h", t: "palm-zone", say: "다른 방법도 있어요. <b>손 옆면</b>(새끼손가락 쪽)을 화면에 대고 <b>옆으로 쓱</b> 밀어 보세요.", tip: "설정 → 유용한 기능 → 모션 및 제스처 → '손으로 밀어서 캡처'가 켜져 있어야 해요.", wait: 1500,
          after: function (st) { st.capture = true; st.palmZone = false; } },
        { scr: "home", set: { capture: false }, t: "app-gallery", say: "찍은 화면은 <b>갤러리</b>에 들어 있어요. 갤러리를 눌러요." },
        { scr: "gallery", type: "info", say: "맨 앞에 <b>캡처</b>한 화면이 있지요? 이렇게 남겨 두면 나중에 다시 볼 수 있어요." }
      ]
    },
    {
      id: "font", no: 10, icon: "🔠", title: "글씨 크게 하기", sub: "설정에서 글자 키우기",
      steps: [
        { scr: "home", set: { font: 3 }, t: "app-settings", say: "검은 바탕에 회색 톱니바퀴 <b>설정</b>을 눌러요.", tip: "진짜 폰 첫 화면에 없으면 화면을 위로 쓸어 올려 앱스 화면에서 찾아요." },
        { scr: "settings", t: "s-display", say: "조금 아래 초록 해 모양 <b>디스플레이</b>(화면)를 눌러요." },
        { scr: "display", t: "s-font", say: "아래쪽 <b>글자 크기와 스타일</b>을 눌러요." },
        { scr: "font", t: "f-plus", times: 3, say: "<b>글자 크기</b> 막대에서 파란 동그라미 <b>오른쪽</b>을 눌러 글씨를 크게 해요. (3번)", tip: "진짜 폰에서는 동그라미를 오른쪽 큰 '가' 쪽으로 끌어도 돼요.", after: function (st) { st.font = Math.min(8, (st.font || 3) + 1); } },
        { scr: "font", type: "info", say: "위의 글씨가 커졌지요? 이제 폰 전체 글씨가 이만큼 커져요." }
      ]
    },
    {
      id: "volume", no: 10, icon: "🔊", title: "소리 크게 하기", sub: "옆 단추와 설정으로",
      steps: [
        { scr: "home", set: { vol: 4, showVol: false }, t: "hw-vup", times: 2, say: "폰 오른쪽 옆면 맨 위 <b>소리 키우기(＋) 단추</b>를 눌러요. (2번)", tip: "줄이려면 바로 아래 단추를 눌러요.",
          after: function (st) { st.vol = Math.min(10, st.vol + 1); st.showVol = true; } },
        { scr: "home", type: "info", say: "소리 막대가 올라갔어요! 전화 오는 <b>벨소리</b>는 설정에서 키워요." },
        { scr: "home", set: { showVol: false }, t: "app-settings", say: "검은 바탕 톱니바퀴 <b>설정</b>을 눌러요." },
        { scr: "settings", t: "s-sound", say: "보라색 스피커 모양 <b>소리 및 진동</b>을 눌러요." },
        { scr: "sound", t: "so-vol", say: "아래쪽 <b>음량</b>을 눌러요." },
        { scr: "volume", set: { ring: 4 }, t: "r-plus", times: 3, say: "맨 위 <b>벨소리</b> 막대에서 파란 동그라미 <b>오른쪽</b>을 눌러요. (3번)", after: function (st) { st.ring = Math.min(10, st.ring + 1); } },
        { scr: "volume", type: "info", say: "이제 전화가 오면 크게 울려요." }
      ]
    },
    {
      id: "wifi", no: 11, icon: "📶", title: "와이파이 켜기", sub: "위에서 쓸어내려 켜요",
      steps: [
        { scr: "home", set: { wifi: false, qp: false }, type: "swipe", dir: "down", t: "pull", say: "화면 <b>맨 위 오른쪽</b>(배터리 숫자 쪽)을 손가락으로 누른 채 <b>아래로</b> 쓸어내려요.", tip: "왼쪽 위에서 내리면 알림만 나와요. 와이파이(Wi-Fi) = 집의 무선 인터넷. 켜 두면 데이터 요금이 덜 나가요.",
          after: function (st) { st.qp = true; } },
        { scr: "home", t: "q-wifi", say: "왼쪽 위 큰 <b>Wi-Fi</b> 단추를 눌러 동그라미를 <b>파랗게</b> 켜요.", wait: 900, after: function (st) { st.wifi = true; } },
        { scr: "home", t: "nav-back", say: "파랗게 켜졌어요! 맨 아래 오른쪽 <b>뒤로( ＜ )</b>를 눌러 닫아요.", after: function (st) { st.qp = false; } },
        { scr: "home", type: "info", say: "맨 위 오른쪽에 와이파이 표시(부채꼴)가 생겼어요. 잘하셨어요!" }
      ]
    },
    {
      id: "nav", no: 11, icon: "🏠", title: "뒤로·홈·앱 닫기", sub: "아래 단추 세 개 익히기",
      steps: [
        { scr: "home", set: { page: "", closed: false }, t: "app-internet", say: "맨 아래 줄 셋째, 파랑·보라 바탕에 하얀 행성 <b>인터넷</b>을 눌러요." },
        { scr: "browser", t: "link-weather", say: "<b>오늘 날씨 보기</b>를 눌러요.", after: function (st) { st.page = "weather"; } },
        { scr: "browser", t: "nav-back", say: "날씨가 나왔어요. 맨 아래 <b>오른쪽 ＜ (뒤로)</b>를 누르면 <b>한 단계 전</b>으로 돌아가요.", after: function (st) { st.page = ""; } },
        { scr: "browser", t: "nav-home", say: "<b>가운데 ▢ (홈)</b>은 언제든 <b>처음 화면</b>으로 가요. 길을 잃으면 이걸 누르세요." },
        { scr: "home", t: "nav-recent", say: "<b>왼쪽 세 줄 ||| (최근 앱)</b>은 열어 둔 앱들을 보여 줘요. 눌러 보세요." },
        { scr: "recents", t: "closeall", say: "열린 앱이 많으면 폰이 느려져요. 맨 아래 <b>모두 닫기</b>를 눌러요.", tip: "하나만 닫으려면 그 앱 화면을 위로 쓱 밀어 올려요.", wait: 900, after: function (st) { st.closed = true; } },
        { scr: "home", type: "info", say: "기억하세요: <b>＜ 뒤로</b>, <b>▢ 처음 화면</b>, <b>||| 열린 앱</b>." }
      ]
    }
  ];

  window.MISSIONS = M;
})();
