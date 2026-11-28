// ============================================================
// LOVE DOCTOR : SECRET  — 본편 HAPPY END 그 후, 병원 비밀연애 이야기
// 대사·점수를 바꾸고 싶으면 2번(대본), 3번(엔딩), 4-2번(가짜 AI 문자)만 고치면 돼요.
// ============================================================

// 이번 스핀오프는 한국어만 (번역표 자리만 남겨 둬요)
const ZH = {};
let lang = "ko";
function t(str) {
  return str;
}


// ============================================================
// 1. 배경 이름표 (image 폴더의 파일)
// ============================================================
const BACKGROUNDS = {
  lobby: "image/bg_lobby.jpg",
  hallway: "image/bg_hallway.jpg",
  store: "image/bg_store.jpg",
  or: "image/bg_or.jpg",
  room: "image/bg_room.jpg",
  rooftop: "image/bg_rooftop.jpg"
};


// ============================================================
// 1-2. 표정 이름표 (본편 사진 재활용 — 새 사진이 생기면 여기만 바꾸면 돼요)
// ============================================================
const FACES = {
  // --- 계수정 ---
  basic: "image/sujeong_basic.png",
  banana: "image/sujeong_banana.png",
  scalpel: "image/sujeong_scalpel.png",
  fail: "image/sujeong_fail.png",
  clawAsk: "image/sujeong_claw_ask.png",
  clawFail: "image/sujeong_claw_fail.png",
  clawSuccess: "image/sujeong_claw_success.png",
  together: "image/sujeong_hidden.png",     // 계수정 + 조원진 둘이 같이 (히든 엔딩)
  sad: "image/sujeong_sad.png",
  chase: "image/sujeong_chase.png",         // 수술복
  s_surprised: "image/sujeong_surprised.png", // 놀람
  s_tired: "image/sujeong_tired.png",       // 수술복, 머리 짚기 (지침·당황)
  s_arms: "image/sujeong_arms.png",         // 팔짱 (엄격·감시)
  s_soft: "image/sujeong_soft.png",         // 눈 내리깔기 (서운·수줍)
  s_eat: "image/sujeong_eat.png",           // 먹는 중

  // --- 조원진 ---
  w_low: "image/wonjin_basic_low.png",
  w_high: "image/wonjin_basic_high.png",
  w_coffee: "image/wonjin_coffee.png",
  w_alone: "image/wonjin_alone.png",
  w_cook: "image/wonjin_cook_success.png",
  w_tease1: "image/wonjin_tease1.png",
  w_tease2: "image/wonjin_tease2.png",
  w_mask: "image/wonjin_hidden.png",         // 수술방 마스크
  w_back: "image/wonjin_reject.png",         // 뒷모습
  w_normal: "image/wonjin_normal.png",
  w_dream: "image/wonjin_bad_dream.png",
  w_coat: "image/wonjin_coat.png",           // 가운, 진지
  w_laugh: "image/wonjin_laugh.png",         // 리본 블라우스, 웃으며 놀림
  w_side: "image/wonjin_side.png",           // 사복, 옆눈질 (질투·의심)
  w_look: "image/wonjin_look.png"            // 가운, 옆을 봄 (감시)
};


// ============================================================
// 1-3. 사진첩 (게임 중에 찍거나 받은 사진 — 한 번 보면 사진첩에 저장돼요)
// ============================================================
const PHOTOS = [
  { id: "s_flower", route: "sujeong", src: "image/photo_sujeong_flower.jpg", caption: "몰래 찍은 철쭉 앞 계수정 🌺", hint: "계수정 루트 · DAY 3" },
  { id: "s_outfit", route: "sujeong", src: "image/photo_sujeong_outfit.jpg", caption: "주말 데이트 사복 검사 🖤", hint: "계수정 루트 · 주말 약속 문자" },
  { id: "s_poke", route: "sujeong", src: "image/photo_sujeong_poke.jpg", caption: "비상계단 점심, 볼 콕 👉", hint: "계수정 루트 · DAY 1 점심" },
  { id: "s_old", route: "sujeong", src: "image/photo_sujeong_old.jpg", caption: "계수정이 찾은 옛날 사진 📷", hint: "계수정 루트 · DAY 3 아침" },
  { id: "s_date", route: "sujeong", src: "image/photo_sujeong_date.jpg", caption: "첫 데이트 날, 꾸민 계수정 😉", hint: "계수정 루트 · 토요일" },
  { id: "w_home", route: "wonjin", src: "image/photo_wonjin_home.jpg", caption: "책 한 줄도 못 읽는 교수님 🐶", hint: "조원진 루트 · DAY 1 밤 문자" },
  { id: "w_sleep", route: "wonjin", src: "image/photo_wonjin_sleep.jpg", caption: "당직실에서 잠든 교수님 💤", hint: "조원진 루트 · DAY 3 당직실" },
  { id: "w_hallway", route: "wonjin", src: "image/photo_wonjin_hallway.jpg", caption: "복수의 셀카 (옆 인턴은 그냥 자는 중) 😤", hint: "조원진 루트 · 질투 문자" },
  { id: "w_cafe", route: "wonjin", src: "image/photo_wonjin_cafe.jpg", caption: "첫 데이트, 먼저 와서 기다리는 교수님 ☕", hint: "조원진 루트 · 토요일" },
  { id: "w_mirror", route: "wonjin", src: "image/photo_wonjin_mirror.jpg", caption: "주말 데이트 거울 셀카 🧥", hint: "조원진 루트 · 주말 약속 문자" },
  { id: "both_mask", route: "both", src: "image/photo_both_mask.jpg", caption: "비밀 공유자들의 수술방 셀카 😷", hint: "어느 루트든 · 히든 엔딩" }
];


// ============================================================
// 2. 대본
//  name: "계수정" / "조원진" / "player"(플레이어 이름) / ""(나레이션)
//  choices 안의 love: 호감도, danger: 들킬 위험(%)
//  chat: 가짜 AI 문자 (4-2번 CHAT_BANK의 말투로 답장해요)
//  minigame: 미니게임 (success / normal / fail 결과)
// ============================================================
const stories = {
  // ==========================================================
  // 계수정 루트 — 감시자: 조원진 교수
  // ==========================================================
  sujeong: [
    // ===================== DAY 1 =====================
    { card: "DAY 1 · 월요일", sub: "비밀연애 첫날" },
    { bg: "lobby", char: false, name: "", text: "(본편 HAPPY END 다음 날 아침. 계수정 선생님과 사귄 지 딱 하루째.)" },
    { name: "", text: "(어젯밤 받은 '여자친구 이제 퇴근.' 문자를… 몇 번이나 다시 봤는지 모르겠다.)" },
    { name: "", text: "(그때, 휴대폰이 울렸다.)" },
    {
      chat: {
        from: "계수정",
        context: "morning",
        messages: ["일어났습니까.", "오늘부터 병원에서는 평소처럼 대하는 겁니다. 알죠?", "할 말 있으면 점심에 '거기'로 와요.", "…그리고 어젯밤 내가 마지막에 보낸 문자, 뭐였는지 기억합니까?"],
        turns: 4,
        closing: "출근하죠. 병원에선 모르는 사이입니다."
      }
    },

    { bg: "hallway", char: true, face: "w_normal", name: "조원진", text: "어, 외과 인턴 선생. 좋은 아침." },
    {
      face: "w_look",
      name: "조원진",
      text: "근데 계선생이 오늘 아침부터 웃던데. 무슨 일 있어요?",
      question: "조원진 교수님이 뭔가 눈치챈 것 같다…!",
      choices: [
        { text: "글쎄요? 전 잘 모르겠는데요", love: 0, danger: -5, reply: [
          { name: "player", text: "글쎄요? 전 잘 모르겠는데요." },
          { face: "w_normal", name: "조원진", text: "…그래요? 난 또 좋은 일 있나 했지." }
        ] },
        { text: "(얼굴이 빨개진다)", love: 5, danger: 15, reply: [
          { name: "", text: "(얼굴이 확 달아올랐다.)" },
          { face: "w_tease2", name: "조원진", text: "인턴 선생 얼굴은 왜 빨개져요? 흐음." }
        ] },
        { text: "바나나우유 덕분 아닐까요?", love: 5, danger: 5, reply: [
          { name: "player", text: "바나나우유 덕분 아닐까요?" },
          { face: "w_high", name: "조원진", text: "계선생이 바나나우유 하나로 저렇게 웃을 사람이 아닌데." }
        ] }
      ]
    },
    { face: "w_normal", name: "조원진", text: "아무튼. 계선생 기분 좋을 때 인턴 선생도 잘 보여 둬요. 기회예요." },
    { name: "player", text: "(…이미 잘 보였는데요, 교수님.)" },

    // --- 점심: 비상계단 잠입 ---
    { char: false, name: "", text: "(점심시간. '거기'는 당연히… 비상계단이다.)" },
    { name: "", text: "(그런데 조원진 교수님이 복도를 왔다 갔다 하고 있다.)" },
    {
      name: "",
      text: "(교수님이 뒤돌아 있을 때만 움직이자!)",
      minigame: {
        type: "stairs",
        watcher: "w_look",
        watcherName: "조원진",
        success: { love: 20, reply: [
          { char: true, face: "clawAsk", name: "계수정", text: "3분 늦었습니다." },
          { face: "clawSuccess", name: "계수정", text: "…그래도 왔으니까, 봐줍니다." }
        ] },
        fail: { love: 5, danger: 20, reply: [
          { char: true, face: "w_tease1", name: "조원진", text: "인턴 선생, 점심시간에 비상계단엔 왜요?" },
          { name: "player", text: "우, 운동이요! 계단 운동!" },
          { face: "w_tease1", name: "조원진", text: "…그래요. 열심히 해요, 운동." },
          { face: "clawAsk", name: "계수정", text: "(한참 뒤) …방금 그거, 들킨 겁니까?" }
        ] }
      }
    },
    {
      face: "basic",
      name: "계수정",
      text: "점심시간 20분 남았습니다.",
      question: "비상계단, 단둘이. 뭐 하지?",
      choices: [
        { text: "도시락 같이 먹어요", love: 10, reply: [
          { name: "player", text: "도시락 싸 왔어요. 같이 먹어요!" },
          { face: "banana", name: "계수정", text: "…후식은 내가 가져왔습니다." },
          { face: "s_eat", name: "계수정", text: "(한 입 먹고) …맛있네요. 앞으로 점심은 비상계단입니다." }
        ] },
        { text: "손 잡아도 돼요?", love: 15, danger: 5, reply: [
          { name: "player", text: "선생님… 손 잡아도 돼요?" },
          { face: "clawSuccess", name: "계수정", text: "…3초만." },
          { name: "", text: "(3초는 훨씬 넘게 지나갔다.)" }
        ] },
        { text: "조원진 교수님이 의심하는 것 같아요", love: 0, danger: -5, reply: [
          { name: "player", text: "조원진 교수님이 뭔가 눈치채신 것 같아요." },
          { face: "basic", name: "계수정", text: "그 사람은 원래 다 의심합니다. 당분간 더 조심하죠." }
        ] }
      ]
    },
    { name: "", text: "(…가만히 있는 선생님 볼이 너무 말랑해 보인다. 휴대폰을 꺼내서…)" },
    { photo: "s_poke" },
    { char: true, face: "s_surprised", name: "계수정", text: "……지금 볼 찌르면서 사진 찍었습니까?" },
    { face: "s_arms", name: "계수정", text: "손가락 치우세요. …사진은 나한테도 보내고." },
    { face: "s_arms", name: "계수정", text: "규칙 정합시다. 병원에선 존댓말, 눈 마주치기 금지, 문자는 퇴근 후에만." },
    {
      face: "s_arms",
      name: "계수정",
      text: "…이의 있습니까?",
      question: "비밀연애 규칙에 대해…",
      choices: [
        { text: "눈 마주치기 금지는 너무해요", love: 10, danger: 5, reply: [
          { name: "player", text: "눈 마주치기 금지는 너무해요…" },
          { face: "clawSuccess", name: "계수정", text: "…그럼 하루 세 번까지만." }
        ] },
        { text: "네, 완벽하게 지킬게요", love: 5, danger: -5, reply: [
          { name: "player", text: "네! 완벽하게 지킬게요." },
          { face: "basic", name: "계수정", text: "좋습니다. 그 대답, 기억해 두죠." }
        ] },
        { text: "문자는 퇴근 전에도 할래요", love: 0, danger: 10, reply: [
          { name: "player", text: "문자는 퇴근 전에도 할래요!" },
          { face: "fail", name: "계수정", text: "근무 중에 휴대폰 보다 걸리면 둘 다 끝입니다." }
        ] }
      ]
    },

    // --- 오후: 바나나우유 몰래 배달 ---
    { bg: "hallway", char: false, name: "", text: "(오후. 의국 앞 복도에 계수정 선생님 사물함이 있다.)" },
    {
      name: "",
      text: "(선생님 사물함에 바나나우유를 몰래 넣어 두자. 들키지 않게!)",
      minigame: {
        type: "banana",
        success: { love: 20, reply: [
          { name: "", text: "(퇴근 무렵, 복도에서 계수정 선생님과 스쳐 지나갔다.)" },
          { char: true, face: "banana", name: "계수정", text: "누가 내 사물함에 바나나우유를 넣어 놨더군요. …범인은 잡지 않겠습니다." }
        ] },
        fail: { love: 0, danger: 20, reply: [
          { char: true, face: "w_tease2", name: "조원진", text: "어라? 인턴 선생이 왜 계선생 사물함을 열어요?" },
          { name: "player", text: "이, 이건 그… 배달 심부름이에요!" },
          { face: "w_high", name: "조원진", text: "바나나우유 배달 심부름. 흐음. 그런 걸로 해 줄게요." }
        ] }
      }
    },

    // --- 저녁: 회식 중 문자 ---
    { bg: "store", char: false, name: "", text: "(저녁, 외과·마취과 합동 회식. 계수정 선생님은 맞은편, 조원진 교수님은 바로 옆자리다.)" },
    { char: true, face: "s_eat", name: "", text: "(맞은편 계수정 선생님은 고기만 먹는 척하며… 이쪽을 보고 있다.)" },
    { face: "w_laugh", name: "조원진", text: "인턴 선생, 계선생이랑 같은 과 있으니까 좋죠? 계선생 무섭지 않아요?" },
    {
      face: "w_laugh",
      name: "조원진",
      text: "솔직하게 말해 봐요. 계선생 어때요?",
      question: "맞은편에서 계수정 선생님이 듣고 있다…",
      choices: [
        { text: "엄청 무서워요", love: -5, danger: -10, reply: [
          { name: "player", text: "엄청 무서워요. 메스 건넬 때마다 떨려요." },
          { face: "fail", name: "계수정", text: "(맞은편에서) …그렇습니까." }
        ] },
        { text: "존경하는 선생님이에요", love: 10, danger: 5, reply: [
          { name: "player", text: "제가 제일 존경하는 선생님이에요." },
          { face: "w_tease2", name: "조원진", text: "와, 대답 모범생이네. 계선생, 좋겠다?" },
          { face: "clawSuccess", name: "계수정", text: "…술이나 마시죠." }
        ] },
        { text: "알고 보면 귀여우세요", love: 10, danger: 20, reply: [
          { name: "player", text: "알고 보면 귀여우세요." },
          { face: "w_tease1", name: "조원진", text: "귀여워? 계선생이? 인턴 선생, 계선생이랑 뭐 있어요?" },
          { face: "s_surprised", name: "계수정", text: "……(사레들림)" }
        ] }
      ]
    },
    { char: false, name: "", text: "(테이블 아래에서 휴대폰이 진동했다.)" },
    {
      chat: {
        from: "계수정",
        context: "party",
        messages: ["회식 자리에서 휴대폰 보지 마세요.", "조교수님이 그쪽 옆에 있잖습니까.", "배고프면 내 가방 앞주머니. 뭐가 있는지는 비밀."],
        turns: 4,
        closing: "건배 들어갑니다. 휴대폰 내려놓으세요."
      }
    },

    // ===================== DAY 2 =====================
    { card: "DAY 2 · 화요일", sub: "단톡방과 칸쵸" },
    { bg: "room", char: false, name: "", text: "(다음 날 아침. 졸린 눈으로 '선생님 보고싶어요♡'를 보냈다.)" },
    { fx: "flash", name: "", text: "(…보낸 곳이 '외과 의국 단톡방'이었다!!!)" },
    {
      name: "",
      text: "(사람들이 읽기 전에 수습해야 해!)",
      minigame: {
        type: "groupchat",
        room: "외과 의국 단톡방 (12)",
        message: "선생님 보고싶어요♡",
        success: { love: 15, reply: [
          { name: "", text: "(아무도 못 봤다. …아마도.)" },
          { bg: "hallway", char: true, face: "w_look", name: "조원진", text: "방금 단톡에 뭐 올라왔다가 지워진 것 같던데. 기분 탓인가." }
        ] },
        fail: { love: 0, danger: 25, reply: [
          { bg: "hallway", char: true, face: "w_tease1", name: "조원진", text: "'선생님 보고싶어요♡'… 인턴 선생, 이거 누구한테 보낸 거예요?" },
          { name: "player", text: "어, 엄마요!" },
          { face: "w_laugh", name: "조원진", text: "엄마를 선생님이라고 불러요?" },
          { face: "s_tired", name: "계수정", text: "(복도 끝에서 머리를 짚으며) …하아." }
        ] }
      }
    },

    // --- 오전 회진 ---
    { bg: "room", char: true, face: "basic", name: "", text: "(오전 회진. 계수정 선생님 뒤로 의국 사람들이 줄줄이 따라간다.)" },
    { face: "s_arms", name: "계수정", text: "{player} 선생. 이 환자 수술 후 첫 번째로 확인할 거." },
    {
      face: "s_arms",
      name: "계수정",
      text: "말해 보세요.",
      question: "모두가 보고 있다. 대답은…",
      choices: [
        { text: "활력징후랑 출혈 확인입니다", love: 10, reply: [
          { name: "player", text: "활력징후랑 수술 부위 출혈부터 확인합니다." },
          { face: "clawSuccess", name: "계수정", text: "맞습니다. …다음." }
        ] },
        { text: "네, 선생님♡", love: 5, danger: 15, reply: [
          { name: "player", text: "네, 선생님♡" },
          { name: "", text: "(…말끝에 하트가 붙어 버렸다. 의국 사람들이 술렁인다.)" },
          { face: "s_surprised", name: "계수정", text: "……대답을 하라고 했습니다." }
        ] },
        { text: "잘 모르겠습니다…", love: -5, reply: [
          { name: "player", text: "잘… 모르겠습니다." },
          { face: "fail", name: "계수정", text: "오늘 퇴근 전까지 공부해서 보고하세요. 개인적으로." },
          { name: "", text: "(…'개인적으로'에 묘하게 힘이 들어가 있었다.)" }
        ] }
      ]
    },

    // --- 점심: 매점 칸쵸 사건 ---
    { bg: "store", char: true, face: "w_laugh", name: "조원진", text: "어, 인턴 선생. 마침 잘 만났다. 이거 먹어요." },
    { name: "", text: "(조원진 교수님이 칸쵸를 내밀었다. 그런데… 매점 입구에 계수정 선생님이 서 있다.)" },
    {
      face: "w_high",
      name: "조원진",
      text: "왜요? 칸쵸 싫어해요?",
      question: "계수정 선생님 눈빛이 따갑다…",
      choices: [
        { text: "감사합니다! (받는다)", love: -10, reply: [
          { name: "player", text: "감사합니다, 교수님!" },
          { char: true, face: "s_soft", name: "계수정", text: "…맛있겠네요, 칸쵸." },
          { name: "", text: "(계수정 선생님은 바나나우유만 사서 휙 나가 버렸다.)" }
        ] },
        { text: "계수정 선생님 드리세요", love: 10, danger: 10, reply: [
          { name: "player", text: "그거 계수정 선생님 드리세요. 좋아하시던데." },
          { face: "w_tease2", name: "조원진", text: "인턴 선생이 계선생 간식 취향을 어떻게 알아요?" },
          { face: "clawSuccess", name: "계수정", text: "(입구에서) …받겠습니다." }
        ] },
        { text: "다이어트 중이라서요", love: 0, danger: 5, reply: [
          { name: "player", text: "아, 저 다이어트 중이라서요!" },
          { face: "w_side", name: "조원진", text: "인턴이 무슨 다이어트야. 계선생 눈치 보는 거예요?" },
          { name: "player", text: "아, 아닌데요…?!" }
        ] }
      ]
    },

    // --- 오후: 장갑 ---
    { bg: "or", char: true, face: "chase", name: "계수정", text: "수술 들어갑니다. {player} 선생, 장갑." },
    { name: "", text: "(손가락 하나하나… 순서대로 정확하게!)" },
    {
      name: "",
      text: "(장갑을 끼워 드리자.)",
      minigame: {
        type: "gloves",
        side: { face: "scalpel", text: "빨리. 근데 정확하게." },
        success: { love: 20, reply: [
          { face: "scalpel", name: "계수정", text: "…손 떨지 마세요." },
          { face: "scalpel", name: "계수정", text: "나까지 떨리니까." }
        ] },
        fail: { love: -5, danger: 10, reply: [
          { face: "fail", name: "계수정", text: "됐습니다, 내가 끼죠." },
          { face: "w_mask", name: "조원진", text: "(마스크 너머로) 둘이 왜 이렇게 오래 걸려요?" }
        ] }
      }
    },
    { face: "w_mask", name: "조원진", text: "(수술이 끝나고) 인턴 선생, 계선생 옆에서 손발 잘 맞던데? 둘이 호흡이 좋네." },
    { face: "chase", name: "계수정", text: "…수술방에선 원래 다 호흡이 좋아야 합니다." },

    // --- 밤: 질투 문자 ---
    { bg: "room", dim: true, char: false, name: "", text: "(그날 밤. 오늘따라 계수정 선생님 문자가 늦다.)" },
    { name: "", text: "(…그리고 드디어 휴대폰이 울렸다.)" },
    {
      chat: {
        from: "계수정",
        context: "jealous",
        messages: ["칸쵸, 맛있었습니까.", "…아닙니다. 그냥 물어본 겁니다.", "조교수님이랑 사이가 좋더군요.", "처음 만났을 때 매점 기계에서 나한테 뭘 해 줬는지는 기억도 안 나겠죠."],
        turns: 4,
        closing: "…됐습니다. 내일 봐요. 늦지 말고."
      }
    },

    // ===================== DAY 3 =====================
    { card: "DAY 3 · 수요일", sub: "같이 퇴근하는 법" },
    { bg: "lobby", char: false, name: "", text: "(다음 날 아침. 내 자리에 바나나우유가 하나 놓여 있었다.)" },
    { name: "", text: "(빨대 포장지에 작은 글씨. '어제는 내가 좀 유치했습니다.')" },
    { char: true, face: "s_soft", name: "", text: "(복도 끝의 계수정 선생님이 눈을 피했다. …귀가 빨갛다.)" },
    {
      name: "",
      text: "(…답장을 보낼 수는 없다. 대신 할 수 있는 건?)",
      question: "바나나우유에 대한 답례는…",
      choices: [
        { text: "빈 병을 선생님 책상에 몰래 놓는다", love: 10, danger: 5, reply: [
          { name: "", text: "(빈 병에 '잘 마셨습니다♡'라고 써서 몰래 돌려놨다.)" },
          { char: true, face: "banana", name: "계수정", text: "(지나가며 작게) …하트는 빼라고 했잖습니까." }
        ] },
        { text: "눈 마주치기 3번 중 1번을 쓴다", love: 10, reply: [
          { name: "", text: "(복도 끝의 계수정 선생님과 딱 한 번, 눈이 마주쳤다.)" },
          { char: true, face: "clawSuccess", name: "계수정", text: "(…남은 건 두 번입니다.)" }
        ] },
        { text: "점심에 칸쵸를 사서 드린다", love: 15, danger: 10, reply: [
          { name: "", text: "(점심에 칸쵸 두 개를 사서 계수정 선생님 가운 주머니에 넣었다.)" },
          { char: true, face: "banana", name: "계수정", text: "…이건 조교수님 칸쵸보다 맛있네요." }
        ] }
      ]
    },

    // --- 오전: 옛날 사진 ---
    { bg: "room", char: false, name: "", text: "(오전 쉬는 시간. 휴대폰에 사진이 한 장 와 있었다.)" },
    { name: "", text: "(계수정: '옛날 사진 찾았습니다. 정리하다가.')" },
    { photo: "s_old" },
    { name: "", text: "(계수정: '…이건 그쪽만 보세요. 저장은 허락합니다.')" },
    {
      name: "",
      text: "(답장을 보내자. 근무 중이니까 짧게!)",
      question: "옛날 사진에 대한 답장은…",
      choices: [
        { text: "지금이랑 똑같이 예뻐요", love: 10, reply: [
          { name: "player", text: "(답장) 지금이랑 똑같이 예뻐요." },
          { name: "", text: "(계수정: '…근무 중에 그런 말 하지 마세요. 표정 관리 안 됩니다.')" }
        ] },
        { text: "머리 길었을 때도 좋네요", love: 10, reply: [
          { name: "player", text: "(답장) 머리 길었을 때도 좋네요!" },
          { name: "", text: "(계수정: '다시 기를까 고민 중입니다. …그쪽 의견 반영해서.')" }
        ] },
        { text: "바로 배경화면 했어요", love: 5, danger: 10, reply: [
          { name: "player", text: "(답장) 바로 배경화면 했어요!" },
          { name: "", text: "(계수정: '병원에서 휴대폰 켜지 마세요. 절대.')" }
        ] }
      ]
    },

    // --- 점심: 병원 앞 화단 (몰래 찍은 사진) ---
    { bg: "lobby", char: false, name: "", text: "(점심시간, 병원 앞 화단. 철쭉이 한가득 피었다.)" },
    { name: "", text: "(…계수정 선생님이 아무도 없는 줄 알고 꽃 냄새를 맡고 있다.)" },
    { name: "", text: "(이건 못 참지. 몰래 한 장…)" },
    { photo: "s_flower" },
    { char: true, face: "s_surprised", name: "계수정", text: "…방금 찍었습니까?" },
    {
      face: "s_arms",
      name: "계수정",
      text: "지우세요. 지금 당장.",
      question: "방금 찍은 사진, 어떻게 하지?",
      choices: [
        { text: "배경화면으로 할 건데요?", love: 10, danger: 10, reply: [
          { name: "player", text: "이거 배경화면으로 할 건데요?" },
          { face: "s_soft", name: "계수정", text: "…잠금화면은 안 됩니다. 남들이 봅니다." },
          { name: "", text: "(…홈 화면은 된다는 뜻이다.)" }
        ] },
        { text: "선생님한테도 보내 드릴게요", love: 15, reply: [
          { name: "player", text: "선생님한테도 보내 드릴게요!" },
          { face: "s_soft", name: "계수정", text: "……보내요. 원본으로." }
        ] },
        { text: "(아쉽지만 지운다)", love: 0, danger: -5, reply: [
          { name: "", text: "(아쉽지만 선생님 앞에서 사진을 지웠다.)" },
          { face: "s_soft", name: "계수정", text: "…최근 삭제한 항목에는 남아 있겠네요. 거기까진 안 봅니다." }
        ] }
      ]
    },

    // --- 퇴근 탈출 (비상계단 하드) ---
    { bg: "hallway", dim: true, char: false, name: "", text: "(퇴근 시간. 같이 퇴근하려면 정문 말고… 비상계단.)" },
    { char: true, face: "w_coat", name: "조원진", text: "(복도를 서성이며) 오늘따라 퇴근하기 싫네~" },
    { char: false, name: "", text: "(조원진 교수님이 오늘은 더 자주 돌아본다. 조심!)" },
    {
      name: "",
      text: "(계수정 선생님이 비상계단에서 기다리고 있다!)",
      minigame: {
        type: "stairs",
        hard: true,
        watcher: "w_coat",
        watcherName: "조원진",
        success: { love: 15, reply: [
          { bg: "rooftop", char: true, face: "clawSuccess", name: "계수정", text: "성공입니다. …같이 퇴근하는 거, 생각보다 스릴 있네요." }
        ] },
        fail: { love: 5, danger: 20, reply: [
          { char: true, face: "w_tease1", name: "조원진", text: "인턴 선생? 퇴근은 정문으로 하는 거예요. …아, 계선생도 거기 있었어요?" },
          { face: "s_tired", name: "계수정", text: "…산책 중이었습니다." }
        ] }
      }
    },

    // --- 밤: 주말 약속 문자 ---
    { bg: "room", dim: true, char: false, name: "", text: "(집에 도착하자마자, 휴대폰이 울렸다.)" },
    {
      chat: {
        from: "계수정",
        context: "weekend",
        photo: "s_outfit",
        photoText: "주말에 이거 입고 가도 됩니까. 사복이 어색해서.",
        messages: ["이번 주말, 둘 다 오프입니다.", "병원 밖에서 만나는 거, 처음이네요.", "가고 싶은 데 있으면 말해 봐요. 아니면… 고백 받았던 데, 기억합니까?", "그리고 문제. 우리 사귄 지 오늘로 며칠째입니까?"],
        turns: 4,
        closing: "잘 자요, {player}. 주말에 봅시다."
      }
    },
    { card: "DAY 4 · 토요일", sub: "첫 데이트" },
    { bg: "room", dim: false, char: false, name: "", text: "(토요일 아침. 약속 시간 두 시간 전에 사진이 왔다.)" },
    { photo: "s_date" },
    { name: "", text: "(계수정: '그쪽이랑 데이트하려고 꾸몄습니다.')" },
    { name: "", text: "(계수정: '…늦으면 이 사진 회수합니다.')" },
    { bg: "rooftop", name: "", text: "(그리고 약속 장소. 병원 말고, 다른 옥상.)" },
    { char: true, face: "clawSuccess", name: "계수정", text: "{player}. 비밀연애 일주일, 해 보니까 어떻습니까." }
  ],

  // ==========================================================
  // 조원진 루트 — 감시자: 계수정 선생
  // ==========================================================
  wonjin: [
    // ===================== DAY 1 =====================
    { card: "DAY 1 · 월요일 밤", sub: "비상계단에서 만나" },
    { bg: "hallway", dim: true, char: false, name: "", text: "(본편 HAPPY END 그날 밤. '있다 비상계단에서 만나'.)" },
    { name: "", text: "(…가야 한다. 그런데 비상계단 가는 복도에 누가 서 있다.)" },
    { char: true, face: "s_arms", name: "계수정", text: "{player} 선생. 마취과로 보냈더니 얼굴이 좋아졌네요." },
    {
      face: "s_arms",
      name: "계수정",
      text: "이 시간까지 퇴근 안 하고 뭐 합니까.",
      question: "외과 시절 보스, 계수정 선생님이다…!",
      choices: [
        { text: "마취과가 적성인가 봐요", love: 0, danger: -5, reply: [
          { name: "player", text: "마취과가 적성에 맞나 봐요!" },
          { face: "basic", name: "계수정", text: "…다행이네요. 외과에선 메스도 못 건네더니." }
        ] },
        { text: "다 조교수님 덕분이죠!", love: 5, danger: 15, reply: [
          { name: "player", text: "다 조교수님 덕분이죠!" },
          { face: "s_surprised", name: "계수정", text: "조교수님 '덕분'?" }
        ] },
        { text: "바나나우유 사러 가요", love: 0, danger: 5, reply: [
          { name: "player", text: "바나나우유 사러 가는 길이에요!" },
          { face: "banana", name: "계수정", text: "매점은 반대쪽입니다만." }
        ] }
      ]
    },
    { char: false, name: "", text: "(계수정 선생님은 복도 끝에서 서류를 보고 있다. 안 볼 때만 움직이자!)" },
    {
      name: "",
      text: "(비상계단까지, 들키지 말고!)",
      minigame: {
        type: "stairs",
        watcher: "s_arms",
        watcherName: "계수정",
        success: { love: 20, reply: [
          { char: true, face: "w_high", name: "조원진", text: "늦었네. …뛰어왔나 봐요, 숨찬 거 보니." },
          { face: "w_high", name: "조원진", text: "계선생한테 안 걸렸어요? 잘했어." }
        ] },
        fail: { love: 5, danger: 20, reply: [
          { char: true, face: "fail", name: "계수정", text: "{player} 선생. 이 시간에 비상계단엔 무슨 일입니까?" },
          { name: "player", text: "계, 계단 운동이요!" },
          { face: "basic", name: "계수정", text: "…밤 11시에." },
          { face: "w_low", name: "조원진", text: "(한참 뒤) 왜 이렇게 늦었어요. …설마 계선생한테 걸렸어요?" }
        ] }
      }
    },
    { face: "w_laugh", name: "조원진", text: "우리 규칙 하나만 정하자. 병원에선 '교수님', 밖에선… 그건 나중에 정하고." },
    {
      face: "w_high",
      name: "조원진",
      text: "인턴 선생은 바라는 거 없어요?",
      question: "비밀연애 규칙, 하나만 말할 수 있다면…",
      choices: [
        { text: "매일 비상계단에서 5분만요", love: 10, danger: 5, reply: [
          { name: "player", text: "매일 비상계단에서 5분만 봐요." },
          { face: "w_normal", name: "조원진", text: "5분이면 너무 짧은데. …10분으로 하자." }
        ] },
        { text: "계수정 선생님한텐 절대 비밀!", love: 5, danger: -5, reply: [
          { name: "player", text: "계수정 선생님한텐 절대 비밀이에요!" },
          { face: "w_low", name: "조원진", text: "그게 제일 어려운 거 알죠? 계선생 눈치 백 단이에요." }
        ] },
        { text: "교수님이 먼저 문자해 주세요", love: 10, reply: [
          { name: "player", text: "교수님이 먼저 문자해 주세요!" },
          { face: "w_high", name: "조원진", text: "…그건 이미 하고 있잖아요." }
        ] }
      ]
    },

    { bg: "room", char: false, name: "", text: "(집에 돌아오자마자 휴대폰이 울렸다.)" },
    {
      chat: {
        from: "조원진",
        context: "night",
        photo: "w_home",
        photoText: "나도 집 도착. 책 펴 놨는데 한 줄도 안 읽혀요. 누구 때문에.",
        messages: ["잘 들어갔어요?", "아까 비상계단에서 너무 빨리 가더라.", "근데 배고프다. 누가 딸기 들어간 거 만들어 주면 좋겠는데.", "아, 우리 처음 문자한 날 내가 뭐 물어봤는지 기억나요?"],
        turns: 4,
        closing: "자요. 내일 수술방에서 아는 척하지 말고."
      }
    },

    // ===================== DAY 2 =====================
    { card: "DAY 2 · 화요일", sub: "커피와 바나나우유" },
    { bg: "store", char: true, face: "w_coffee", name: "조원진", text: "인턴 선생. 커피 한 잔 타 줄 수 있어요?" },
    { face: "w_coffee", name: "조원진", text: "내 취향은… 맞혀 봐요. 사귀는 사이면 그 정도는 알아야지." },
    {
      name: "",
      text: "(교수님 말 속에 힌트가 있다!)",
      minigame: {
        type: "coffee",
        success: { love: 20, reply: [{ face: "w_cook", name: "조원진", text: "…딱 내 입맛이네. 언제 이렇게 공부했어요?" }] },
        normal: { love: 10, reply: [{ face: "w_coffee", name: "조원진", text: "음, 거의 맞았어요. 나머지는 사귀면서 배워요." }] },
        fail: { love: -5, reply: [{ face: "w_side", name: "조원진", text: "이건… 계선생 취향인데요? 나랑 계선생 헷갈린 거 아니죠?" }] }
      }
    },

    // --- 수술 전 마취 설명 ---
    { bg: "or", char: true, face: "w_mask", name: "조원진", text: "인턴 선생, 이 환자 마취 들어가기 전에 제일 먼저 확인할 거." },
    { name: "", text: "(그때 수술방 문이 열리고, 계수정 선생님이 들어왔다.)" },
    {
      face: "w_mask",
      name: "조원진",
      text: "계선생 왔네. 인턴 선생, 대답해 봐요.",
      question: "계수정 선생님이 지켜보고 있다…",
      choices: [
        { text: "금식 여부랑 알레르기 확인입니다", love: 10, reply: [
          { name: "player", text: "금식 여부랑 약물 알레르기부터 확인합니다." },
          { face: "w_mask", name: "조원진", text: "합격. 계선생, 우리 인턴 잘 키웠죠?" },
          { face: "s_surprised", name: "계수정", text: "…'우리' 인턴이요?" }
        ] },
        { text: "교수님 오늘 멋있으세요", love: 5, danger: 15, reply: [
          { name: "player", text: "그 전에… 교수님 오늘 멋있으세요." },
          { face: "chase", name: "계수정", text: "{player} 선생. 마취과에선 대답을 그렇게 합니까?" },
          { face: "w_mask", name: "조원진", text: "(마스크 속에서 웃음 참는 중)" }
        ] },
        { text: "(교수님 눈만 쳐다본다)", love: 0, danger: 10, reply: [
          { name: "", text: "(대답 대신 마스크 위 교수님 눈만 멍하니 쳐다봤다.)" },
          { face: "w_mask", name: "조원진", text: "…인턴 선생, 대답." },
          { face: "s_arms", name: "계수정", text: "(둘을 번갈아 보며) 흐음." }
        ] }
      ]
    },

    // --- 점심: 단톡방 대참사 ---
    { bg: "store", char: false, name: "", text: "(점심시간. '교수님 커피 맛있었어요? ♡'를 보냈다.)" },
    { fx: "flash", name: "", text: "(…보낸 곳이 '외과·마취과 합동 단톡방'이었다!!!)" },
    {
      name: "",
      text: "(계수정 선생님도 있는 방이다. 빨리 수습해!)",
      minigame: {
        type: "groupchat",
        room: "외과·마취과 합동방 (21)",
        message: "교수님 커피 맛있었어요? ♡",
        success: { love: 15, reply: [
          { char: true, face: "w_normal", name: "조원진", text: "단톡에 방금 뭐 올라왔다 지워졌던데. 인턴 선생 아니죠?" },
          { name: "player", text: "아, 아닌데요?" },
          { face: "w_high", name: "조원진", text: "…아니면 됐고. (근데 왜 웃지?)" }
        ] },
        fail: { love: 0, danger: 25, reply: [
          { bg: "hallway", char: true, face: "s_arms", name: "계수정", text: "'교수님 커피 맛있었어요♡'." },
          { face: "clawAsk", name: "계수정", text: "마취과에 교수님이 몇 분 계시죠, {player} 선생?" },
          { name: "player", text: "……." }
        ] }
      }
    },

    // --- 오후: 매점 바나나우유 사건 ---
    { bg: "store", char: true, face: "banana", name: "계수정", text: "{player} 선생. 마취과에서 고생한다면서요. 이거 마셔요." },
    { name: "", text: "(계수정 선생님이 바나나우유를 내밀었다. 그런데… 매점 입구에 조원진 교수님이 서 있다.)" },
    {
      face: "banana",
      name: "계수정",
      text: "내가 바나나우유 나눠 주는 거, 흔한 일 아닙니다.",
      question: "조원진 교수님 표정이 굳었다…",
      choices: [
        { text: "감사합니다! (받는다)", love: -10, reply: [
          { name: "player", text: "감사합니다, 선생님!" },
          { char: true, face: "w_side", name: "조원진", text: "…바나나우유 좋겠네요, 인턴 선생." },
          { name: "", text: "(조원진 교수님은 커피만 들고 휙 나가 버렸다.)" }
        ] },
        { text: "조교수님 몫도 하나 살게요", love: 10, danger: 10, reply: [
          { name: "player", text: "아, 그럼 조교수님 것도 하나 살게요!" },
          { face: "clawAsk", name: "계수정", text: "…왜 갑자기 조교수님 걸 챙깁니까?" },
          { char: true, face: "w_high", name: "조원진", text: "(입구에서) 오, 고마워요. 역시 우리 인턴." }
        ] },
        { text: "저 우유 알레르기 있어요", love: 0, danger: 5, reply: [
          { name: "player", text: "아, 저 우유 알레르기가 있어서요…" },
          { face: "fail", name: "계수정", text: "아까 라떼 마시는 거 봤습니다만." },
          { name: "player", text: "……." }
        ] }
      ]
    },
    { bg: "room", dim: true, char: false, name: "", text: "(그날 저녁. 조원진 교수님한테서 문자가 왔다.)" },
    {
      chat: {
        from: "조원진",
        context: "jealous",
        photo: "w_hallway",
        photoText: "나도 다른 인턴이랑 있는데. …농담. 얘 그냥 자는 중.",
        messages: ["계선생이 바나나우유 사 줬다면서요.", "…맛있었어요?", "아니 그냥. 궁금해서.", "인턴 선생 마취과 첫날, 내가 손 잡고 제일 먼저 잰 거. 그건 기억해요?"],
        turns: 4,
        closing: "…됐어요. 내일 커피는 두 잔 타 와요. 나 두 잔 마실 거야."
      }
    },

    // ===================== DAY 3 =====================
    { card: "DAY 3 · 수요일", sub: "당직의 밤" },
    { bg: "lobby", char: false, name: "", text: "(다음 날 아침. 내 자리에 커피 한 잔과 포스트잇이 붙어 있었다.)" },
    { name: "", text: "(포스트잇: '어제 문자는 못 본 걸로. — 마취과 J')" },
    {
      name: "",
      text: "(…J라니. 누가 봐도 조원진 교수님이다.)",
      question: "이 포스트잇, 어떻게 하지?",
      choices: [
        { text: "지갑 속에 고이 간직한다", love: 10, reply: [
          { name: "", text: "(포스트잇을 지갑 제일 안쪽에 넣었다.)" },
          { char: true, face: "w_laugh", name: "조원진", text: "(지나가며) 포스트잇 버렸어요? …안 버렸네. 표정에 다 써 있어." }
        ] },
        { text: "답장 포스트잇을 붙인다", love: 10, danger: 10, reply: [
          { name: "", text: "(교수님 커피잔에 '저는 다 봤는데요? — 인턴 ♡'를 붙여 놨다.)" },
          { char: true, face: "w_tease2", name: "조원진", text: "(작게) …하트는 계선생이 보면 어쩌려고." }
        ] },
        { text: "증거 인멸! 바로 버린다", love: 0, danger: -10, reply: [
          { name: "", text: "(아깝지만 포스트잇을 잘게 찢어 버렸다.)" },
          { char: true, face: "w_normal", name: "조원진", text: "(지나가며) 잘했어요. …근데 좀 서운하네." }
        ] }
      ]
    },

    { bg: "store", char: false, name: "", text: "(저녁, 외과·마취과 합동 회식. 하필 계수정 선생님 옆자리다.)" },
    { char: true, face: "s_eat", name: "계수정", text: "(고기를 먹다 말고) {player} 선생. 요즘 마취과에서 조교수님이랑 붙어 다닌다면서요." },
    {
      face: "s_arms",
      name: "계수정",
      text: "조교수님, 어떤 분입니까? 같이 일해 보니까.",
      question: "맞은편에서 조원진 교수님이 듣고 있다…",
      choices: [
        { text: "엄청 무섭고 깐깐하세요", love: -5, danger: -10, reply: [
          { name: "player", text: "엄청 무섭고 깐깐하세요." },
          { face: "w_look", name: "조원진", text: "(맞은편에서) …그래요?" }
        ] },
        { text: "배울 게 많은 교수님이에요", love: 10, danger: 5, reply: [
          { name: "player", text: "배울 게 정말 많은 교수님이에요." },
          { face: "s_arms", name: "계수정", text: "모범 답안이네요." },
          { face: "w_high", name: "조원진", text: "(맞은편에서 괜히 잔을 든다)" }
        ] },
        { text: "알고 보면 다정하세요", love: 10, danger: 20, reply: [
          { name: "player", text: "알고 보면 엄청 다정하세요." },
          { face: "s_surprised", name: "계수정", text: "다정? 조교수님이? {player} 선생, 조교수님이랑 뭐 있습니까?" },
          { face: "w_side", name: "조원진", text: "……(사레들림)" }
        ] }
      ]
    },
    { char: false, name: "", text: "(테이블 아래에서 휴대폰이 진동했다.)" },
    {
      chat: {
        from: "조원진",
        context: "party",
        messages: ["회식 자리에서 폰 보지 마요.", "계선생이 너 쪽만 보고 있어.", "나 오늘 당직이라 일찍 빠져요. 당직실 엄청 춥던데."],
        turns: 4,
        closing: "먼저 갈게요. 계선생한테 잡히지 말고 들어가요."
      }
    },

    { bg: "room", dim: true, char: true, face: "w_alone", name: "", text: "(새벽, 당직실. 조원진 교수님이 웅크린 채 졸고 있다.)" },
    {
      name: "",
      text: "(숨소리에 맞춰서… 살금살금 담요를 덮어 드리자.)",
      minigame: {
        type: "blanket",
        success: { love: 20, reply: [
          { face: "w_alone", name: "조원진", text: "…다 알고 있었어요." },
          { face: "w_alone", name: "조원진", text: "담요, 따뜻하네." }
        ] },
        fail: { love: 5, danger: 10, reply: [
          { face: "w_dream", name: "조원진", text: "…뭐 해요, 이 시간에?" },
          { name: "", text: "(그때, 복도에서 또각또각 발소리가 들렸다. 계수정 선생님이다!)" }
        ] }
      }
    },
    {
      face: "w_alone",
      name: "조원진",
      text: "인턴 선생도 내일 출근이잖아요.",
      question: "어떻게 할까?",
      choices: [
        { text: "옆에 있어 드릴게요", love: 10, danger: 5, reply: [
          { name: "player", text: "조금만 옆에 있어 드릴게요." },
          { face: "w_alone", name: "조원진", text: "…10분만. 계선생 순찰 돌기 전까지." }
        ] },
        { text: "푹 주무세요. 갈게요", love: 5, reply: [
          { name: "player", text: "푹 주무세요. 저 갈게요." },
          { face: "w_normal", name: "조원진", text: "착하네. …좀 아쉽게." }
        ] }
      ]
    },
    { char: false, name: "", text: "(잠시 후. 교수님이 다시 잠들었다. 담요 아래로… 웃는 얼굴.)" },
    { name: "", text: "(이건 못 참지. 몰래 한 장…)" },
    { photo: "w_sleep" },
    { name: "", text: "(…교수님한텐 비밀이다. 계수정 선생님한테는 더 비밀.)" },

    // ===================== DAY 4 =====================
    { card: "DAY 4 · 목요일", sub: "같이 퇴근하는 법" },
    { bg: "hallway", dim: true, char: false, name: "", text: "(퇴근 시간. 교수님이 비상계단에서 기다린다고 했다.)" },
    { char: true, face: "s_arms", name: "계수정", text: "(복도에서 팔짱을 끼고) …오늘은 여기서 좀 오래 있어야겠네요." },
    { char: false, name: "", text: "(계수정 선생님이 오늘은 더 자주 돌아본다. 조심!)" },
    {
      name: "",
      text: "(비상계단까지, 이번엔 더 빨리!)",
      minigame: {
        type: "stairs",
        hard: true,
        watcher: "s_surprised",
        watcherName: "계수정",
        success: { love: 15, reply: [
          { bg: "rooftop", char: true, face: "w_high", name: "조원진", text: "성공. 계선생 오늘 진짜 오래 서 있던데. …우리 들킨 거 아니죠?" }
        ] },
        fail: { love: 5, danger: 20, reply: [
          { char: true, face: "s_arms", name: "계수정", text: "{player} 선생. 이틀 연속 계단 운동입니까?" },
          { face: "w_low", name: "조원진", text: "(계단 위에서) …나도 운동 중이에요, 계선생." }
        ] }
      }
    },
    { bg: "room", dim: true, char: false, name: "", text: "(그날 밤. 휴대폰이 울렸다.)" },
    {
      chat: {
        from: "조원진",
        context: "weekend",
        photo: "w_mirror",
        photoText: "주말에 이거 입고 갈까. 거울 보다가 찍었어요.",
        messages: ["이번 주말 둘 다 오프래요.", "근데 어제 당직실에서 누가 내 사진 찍었다던데. …나중에 나도 보여 줘요.", "병원 밖에서 보는 거 처음이네.", "어디 갈래요? …아니면 우리 첫 데이트 장소, 기억나요?", "그리고 밖에서는 '교수님' 금지. 나 뭐라고 부를 거예요?"],
        turns: 4,
        closing: "잘 자요, {player}. 주말에 봐."
      }
    },
    { card: "DAY 5 · 토요일", sub: "첫 데이트" },
    { bg: "room", dim: false, char: false, name: "", text: "(토요일. 약속 장소로 가는 길에 사진이 왔다.)" },
    { photo: "w_cafe" },
    { name: "", text: "(조원진: '먼저 와서 기다리는 중. 카페 예쁘다.')" },
    { name: "", text: "(조원진: '…빨리 와요. 사진 찍을 거 없어서 나 찍고 있잖아.')" },
    { bg: "rooftop", name: "", text: "(카페 루프탑. 교수님이 손을 흔든다.)" },
    { char: true, face: "w_high", name: "조원진", text: "{player}. 우리 비밀연애 일주일, 할 만해요?" }
  ]
};


// ============================================================
// 3. 엔딩 (위에서부터 조건에 맞는 첫 번째 엔딩이 나와요)
//  cond: "secret"(숨은 단어 4개 이상) / "rumor"(들킬 위험 높음) / "public" / "hide" / 점수(min)
// ============================================================
const SECRET_NEED = 4;      // 숨은 단어(루트당 6개)를 이만큼 찾으면 히든 엔딩
const SECRET_TOTAL = 6;
const RUMOR_DANGER = 70;    // 들킬 위험이 이 이상이면 소문 엔딩
const PUBLIC_DANGER = 35;   // 호감도 150 이상 + 들킬 위험이 이 이상이면 공개 연애
const HAPPY_LOVE = 150;

const endings = {
  sujeong: [
    {
      id: "s_hidden",
      cond: "secret",
      range: "숨은 단어 4개 이상",
      hint: "문자 속에 숨은 단어가 있다…",
      title: "HIDDEN END · 비밀 공유자",
      text: "그날부터 비밀을 아는 사람이 한 명 늘었다.",
      lines: [
        { char: true, face: "w_laugh", name: "조원진", text: "비상계단, 가방 앞주머니, 뽑기 기계… 내가 모를 줄 알았어요?" },
        { face: "s_surprised", name: "계수정", text: "……언제부터 알았습니까." },
        { face: "together", name: "계수정", text: "…조교수님한테는 말해도 됩니다. 입이 무거우니까." },
        { face: "together", name: "조원진", text: "축하해요. 대신 계선생 바나나우유 값은 이제 인턴 선생 담당." },
        { name: "", text: "(그날 밤, 조원진 교수님한테서 사진이 한 장 왔다. '증거 사진. 우리 둘도 원래 이래요.')" },
        { photo: "both_mask" }
      ]
    },
    {
      id: "s_rumor",
      cond: "rumor",
      range: "들킬 위험 70% 이상",
      hint: "너무 티를 내면…?",
      title: "📢 의국 소문 END",
      text: "다음 날, 외과 의국 단톡방 공지가 바뀌었다.",
      lines: [
        { bg: "hallway", char: true, face: "w_laugh", name: "조원진", text: "인턴 선생. 단톡방에 벌써 다 퍼졌어요. 둘이 사귄다고." },
        { face: "s_tired", name: "계수정", text: "…그러니까 티 내지 말라고 했잖습니까." }
      ]
    },
    {
      id: "s_public",
      cond: "public",
      range: "호감도 150 + 들킬 위험 35~69%",
      hint: "호감도는 높은데, 조금 티가 났다면?",
      title: "💍 공개 연애 END",
      text: "",
      lines: [{ face: "clawSuccess", name: "계수정", text: "어차피 반쯤 들켰습니다. 그냥 말하죠." }],
      phone: {
        name: "계수정",
        notice: "사진을 보냈습니다.",
        steps: [
          { action: "photo", src: "image/sujeong_happy_selfie.jpg" },
          { action: "text", text: "의국 사람들한테 말했습니다." },
          { action: "text", text: "이제 병원에서도 손 잡아도 됩니다. 3초 말고." }
        ]
      }
    },
    {
      id: "s_hide",
      cond: "hide",
      range: "호감도 150 + 들킬 위험 35% 미만",
      hint: "호감도는 높게, 들킬 위험은 낮게!",
      title: "🤫 완벽한 비밀연애 END",
      text: "",
      lines: [{ face: "clawSuccess", name: "계수정", text: "오늘도 아무도 몰랐습니다. …잘했어요." }],
      phone: {
        name: "계수정",
        notice: "새 메시지",
        steps: [
          { action: "text", text: "내일 12시 반." },
          { action: "text", text: "거기서." }
        ]
      }
    },
    {
      id: "s_normal",
      min: 80,
      range: "호감도 80~149",
      title: "💗 NORMAL END · 아직은 조심조심",
      text: "",
      lines: [{ face: "basic", name: "계수정", text: "병원에선 아직 어색하네요. 천천히 합시다." }]
    },
    {
      id: "s_bad",
      min: -999,
      range: "호감도 79 이하",
      title: "💔 BAD END · 벌써 권태기?!",
      text: "",
      lines: [{ face: "s_soft", name: "계수정", text: "우리… 사귄 지 며칠 만에 이래도 되는 겁니까." }]
    }
  ],

  wonjin: [
    {
      id: "w_hidden",
      cond: "secret",
      range: "숨은 단어 4개 이상",
      hint: "문자 속에 숨은 단어가 있다…",
      title: "HIDDEN END · 비밀 공유자",
      text: "그날부터 비밀을 아는 사람이 한 명 늘었다.",
      lines: [
        { char: true, face: "s_arms", name: "계수정", text: "조교수님. 문자 알림 미리보기 좀 끄세요. 다 보입니다." },
        { face: "w_high", name: "조원진", text: "…계선생, 언제부터 알았어요?" },
        { face: "together", name: "계수정", text: "비상계단 첫날부터요. 축하합니다. 대신 제 바나나우유는 조교수님이 사 주시죠." },
        { name: "", text: "(그날 밤, 계수정 선생님한테서 사진이 한 장 왔다. '참고로 우리 둘은 수술방에서 원래 이렇게 친합니다.')" },
        { photo: "both_mask" }
      ]
    },
    {
      id: "w_rumor",
      cond: "rumor",
      range: "들킬 위험 70% 이상",
      hint: "너무 티를 내면…?",
      title: "📢 의국 소문 END",
      text: "외과에서 마취과까지, 소문은 수술보다 빨랐다.",
      lines: [
        { bg: "hallway", char: true, face: "s_arms", name: "계수정", text: "{player} 선생. 외과까지 소문 다 났습니다. 마취과 인턴이랑 조교수님." },
        { face: "w_side", name: "조원진", text: "…계선생 입이 제일 빠른 거 아니에요?" }
      ]
    },
    {
      id: "w_public",
      cond: "public",
      range: "호감도 150 + 들킬 위험 35~69%",
      hint: "호감도는 높은데, 조금 티가 났다면?",
      title: "💍 공개 연애 END",
      text: "",
      lines: [{ face: "w_high", name: "조원진", text: "숨기는 거 이제 피곤하다. 그냥 다 말할래요." }],
      phone: {
        name: "조원진",
        notice: "사진을 보냈습니다.",
        steps: [
          { action: "photo", src: "image/wonjin_happy_selfie.jpg" },
          { action: "text", text: "방금 의국에 다 말했어요." },
          { action: "text", text: "이제 비상계단 말고 정문으로 같이 퇴근해요." }
        ]
      }
    },
    {
      id: "w_hide",
      cond: "hide",
      range: "호감도 150 + 들킬 위험 35% 미만",
      hint: "호감도는 높게, 들킬 위험은 낮게!",
      title: "🤫 완벽한 비밀연애 END",
      text: "",
      lines: [{ face: "w_high", name: "조원진", text: "오늘도 계선생한테 안 들켰다. 우리 좀 잘하는 듯?" }],
      phone: {
        name: "조원진",
        notice: "새 메시지",
        steps: [
          { action: "text", text: "내일도 거기." },
          { action: "text", text: "늦으면 커피는 인턴 선생이 사요." }
        ]
      }
    },
    {
      id: "w_normal",
      min: 80,
      range: "호감도 80~149",
      title: "💗 NORMAL END · 아직은 조심조심",
      text: "",
      lines: [{ face: "w_normal", name: "조원진", text: "우리, 조금만 더 천천히 가요." }]
    },
    {
      id: "w_bad",
      min: -999,
      range: "호감도 79 이하",
      title: "💔 BAD END · 벌써 권태기?!",
      text: "",
      lines: [{ face: "w_back", name: "조원진", text: "나 요즘… 우리가 무슨 사이인지 잘 모르겠어요." }]
    }
  ]
};


// ============================================================
// 4. 미니게임 설명 + 난이도
// ============================================================
const MG_TEXT = {
  stairs: { title: "🚪 비상계단 잠입!", info: "[살금살금] 버튼(또는 스페이스바)을 누르고 있으면 앞으로! 감시자가 돌아보면 손을 떼요! (2번 걸리면 실패)" },
  groupchat: { title: "📱 단톡방 수습!", info: "사람들이 다 읽기 전에, 위에 뜨는 순서대로 버튼을 눌러요! (틀리면 읽음이 확 늘어요)" },
  banana: { title: "🍌 바나나우유 몰래 배달!", info: "🍌 스티커 붙은 사물함을 눌러요! '누가 온다!'가 뜨면 [숨기!] (실수 1번까지 OK)" },
  gloves: { title: "🧤 장갑 끼워 드리기!", info: "손가락 순서를 잘 보고, 그대로 따라 눌러요! (2라운드)" },
  coffee: { title: "☕ 커피 취향 맞추기!", info: "교수님 말 속 힌트를 보고 재료를 골라요! (4문제)" },
  blanket: { title: "🛏️ 몰래 담요 덮기!", info: "숨을 '내쉴 때'(원이 작아질 때)만 [살금!] 버튼! 들이쉴 때 누르면 뒤척여요 (2번이면 깸)" }
};

const SETTINGS = {
  textSpeed: 35,                                                       // 글자 나오는 속도 (작을수록 빠름)
  stairs: { time: 16, speed: 2.3, maxCaught: 2 },                      // 비상계단: 제한시간(초), 걷는 속도, 걸려도 되는 횟수
  groupchat: { start: 12, tick: 650, penalty: 2 },                     // 단톡방: 안 읽은 사람 수, 줄어드는 간격(ms), 틀리면 줄어드는 수
  banana: { rounds: 6, lockerTime: 2600, hideTime: 1300, miss: 1 },    // 바나나: 라운드, 사물함 고를 시간, 숨을 시간, 허용 실수
  gloves: { lengths: [4, 5], showTime: 650 },                          // 장갑: 라운드별 순서 길이, 하나 보여 주는 시간(ms)
  coffee: { time: 7 },                                                 // 커피: 문제당 제한시간(초)
  blanket: { need: 5, breath: 2600, maxStir: 2 }                       // 담요: 필요한 걸음, 숨 한 번 길이(ms), 뒤척여도 되는 횟수
};


// ============================================================
// 4-2. 가짜 AI 문자 말투표
//  플레이어가 친 문장에서 단어(keys)를 찾아 미리 써 둔 답장 중 하나를 골라요.
//  답장이 ["A", "B"]처럼 묶여 있으면 말풍선 두 개로 나눠서 와요.
//  찾는 순서: 욕 → 숨은 단어 → 헤어지자 → 상황별(아침·회식·질투·주말·밤) 전용 → 감시자 이름
//            → 사랑해 → 설렘 → 칭찬 → 일상 주제 → 짧은 답 → 이모지·ㅋㅋ → 긴 문장 → 물음표 → 기본
//  context: morning(아침) / party(회식: 설렘 단어 쓰면 들킬 위험↑) / jealous(질투) / weekend(주말 약속) / night(밤)
// ============================================================
const FLIRT_SOFT = ["좋아해", "좋아요", "좋아"];
const FLIRT_KEYS = ["보고싶", "보고 싶", "밖에없", "밖에 없", "♡", "❤", "💕", "💗", "😘", "자기", "여보", "뽀뽀", "안아", "허그", "설레", "두근", "내꺼", "내 꺼", "애인", "여친", "남친", "연인"];
const LOVE_KEYS = ["사랑", "싸랑", "사릉", "사랑행", "러브", "러뷰", "love", "saranghae", "아이러브", "알러뷰"];
// 띠꺼운 단답 (자음만 / 성의 없는 한마디)
const CURT_WORDS = ["응", "어", "엉", "ㅇ", "네", "넹", "그래", "그러든가", "됐어", "됐다", "몰라", "알아서해", "맘대로해", "마음대로해", "알겠다고", "왜", "뭐", "그래서", "그럼", "아님말고", "흥", "칫"];
const PRAISE_KEYS = ["예뻐", "예쁘", "이뻐", "이쁘", "귀여", "귀엽", "멋있", "멋져", "잘생", "최고", "천재", "짱"];
const SHORT_WORDS = ["응", "ㅇㅇ", "ㅇ", "네", "넹", "넵", "웅", "ㅇㅋ", "오키", "ok", "okay", "알겠어", "알겠어요", "그래", "그래요", "음", "흠", "아", "오"];
const YES_WORDS = ["네", "넹", "넵", "응", "웅", "ㅇㅇ", "예", "그럼", "당연", "당근", "물론", "기억나", "기억해", "기억하죠", "알아요", "맞아"];
const NO_WORDS = ["아니", "아뇨", "아닌데", "몰라", "모르겠", "기억안", "기억 안", "글쎄", "싫어", "ㄴㄴ"];
const FORGOT_KEYS = ["까먹", "잊어", "잊었", "잊어버", "생각안나", "생각 안 나", "기억안", "기억 안", "깜빡"];
// 주제를 찾을 때 헷갈리는 단어는 미리 지워요 (까먹다 → 먹다, 잠깐 → 잠, 아파트 → 아파)
const CONFUSING_WORDS = ["까먹", "잠깐", "잠시", "아파트", "먹먹", "깜빡"];
const BREAKUP_KEYS = ["헤어지", "헤어져", "헤어질", "그만만나", "그만 만나", "이별"];

const CHAT_BANK = {
  sujeong: {
    secrets: [
      { id: "stairs", keys: ["비상계단", "계단"], answer: ["…그래요, 거기. 12시 반.", "늦으면 바나나우유 하나 추가입니다."] },
      { id: "kancho", keys: ["칸쵸"], answer: ["가방에 칸쵸 있는 거 어떻게 알았습니까.", "…반 나눠 줄게요. 테이블 밑으로."] },
      { id: "rooftop", keys: ["옥상"], answer: ["기억하네요.", "토요일 오후 세 시. 병원 옥상 말고, 다른 옥상. 내가 찾아 두죠."] },
      { id: "girlfriend", keys: ["여자친구", "여친", "이제퇴근", "이제 퇴근"], answer: ["…외우고 있었습니까.", "'여자친구 이제 퇴근.' 보내 놓고 세 번 지웠다 썼습니다. 비밀입니다."] },
      { id: "claw", keys: ["뽑기", "인형뽑기", "집게"], answer: ["…기억하네요.", "그때 뽑아 준 바나나우유, 병은 아직 안 버렸습니다."] },
      { id: "days", keys: ["일주일", "7일", "칠일", "5일", "오일", "닷새"], answer: ["정답. 세고 있었네요.", "…나도 세고 있었습니다. 달력에 표시도 했고."] }
    ],
    secretAgain: ["그 얘기는 아까 했습니다.", "같은 말 또 하면 효과 반감입니다."],
    curtWorry: [["……화났습니까?", "내가 뭐 잘못했으면 말로 하세요."], ["답장이 왜 그렇게 짧습니까.", "…무슨 일 있어요?"], ["ㅇㅇ이 뭡니까.", "…기분 안 좋으면 지금 전화… 아니, 내일 얘기해요."]],
    curtMirror: [["ㅇㅇ.", "…이렇게 받으니까 기분 어떻습니까."], ["ㅇㅋ.", "(나도 할 줄 압니다)"], ["네.", "……."]],
    curtHurt: [["…알겠습니다.", "오늘은 그만 얘기하죠. 서운하니까."], ["세 번째 단답입니다.", "나 지금 좀 서운합니다. 알아 두세요."]],
    forgot: [["까먹었습니까.", "…섭섭하네요. 조금."], ["잊어버렸다고요?", "그럼 내일 다시 알려 주죠. 직접."], "까먹은 건 용서합니다. 두 번은 안 됩니다."],
    ya: [["야?", "…여기 '야'가 어디 있습니까. '자기야'겠죠."], ["야라니.", "다시 불러 보세요. 이번엔 제대로."], ["'야'는 금지입니다.", "'자기야'로 다시 보내세요. 기다리겠습니다."]],
    yes: ["좋은 대답입니다.", ["네, 라고 할 줄 알았습니다.", "…그래도 듣고 싶었습니다."], "역시. 대답 빠르네요."],
    no: ["…그렇습니까.", ["아니라고요?", "다시 생각할 시간 3초 줍니다."], "솔직해서 좋네요. 조금 서운하지만."],
    noRemember: ["기억 안 납니까. …힌트는 없습니다.", "잘 생각해 보세요. 우리 둘만 아는 겁니다."],
    myName: ["자기 이름은 왜 보냅니까.", "{player}. …나도 불러 봤습니다."],
    number: ["숫자는 뭡니까. 암호입니까?", "숫자 말고 말로 해요."],
    loveAgain: [["또 그 말입니까.", "…몇 번째인지 세고 있습니다."], ["어제도 들었습니다.", "오늘도 들으니까… 좋네요."]],
    rudeAgain: "…두 번째입니다. 세 번째는 없습니다.",
    breakup: ["……지금 뭐라고 했습니까.", ["농담이면 지금 취소하세요.", "삼 초 줍니다."]],

    contexts: {
      morning: {
        special: [
          { keys: ["출근", "가는중", "가는 중", "지하철", "버스"], answer: ["조심해서 와요. 뛰지 말고.", "지각하면 비밀연애고 뭐고 없습니다."] },
          { keys: ["지각", "늦잠", "늦었"], answer: [["지각입니까?", "…병원 앞 편의점에 바나나우유 사 놨습니다. 그거 들고 뛰어요."]] },
          { keys: ["굿모닝", "좋은아침", "좋은 아침", "잘잤", "잘 잤"], answer: ["좋은 아침입니다. …진짜 좋은 아침이네요.", ["잘 잤습니다.", "그쪽 꿈 꾼 건 비밀입니다."]] },
          { keys: ["어디", "거기"], answer: ["거기는 거기입니다. 우리 둘만 아는 데.", "어디인지 모르면 실망입니다."] }
        ],
        flirt: ["…아침부터 그런 말은 반칙입니다.", "방금 봤잖습니까. 어제.", ["…나도.", "됐죠? 출근해요."], "그런 말은 퇴근하고 하라고 했습니다."],
        fallback: ["출근 준비나 하세요.", "아침엔 짧게 말합시다. 바쁘니까.", "…알겠습니다. 이따 봐요."]
      },
      party: {
        special: [
          { keys: ["술", "소주", "맥주", "건배", "취해", "취했"], answer: ["술 그만 마셔요. 얼굴 빨개졌습니다.", "취한 척하면 데려다줄 거라고 생각했습니까? …맞습니다."] },
          { keys: ["조원진", "조교수", "옆자리", "옆에"], answer: ["알아요. 다 보입니다.", "조교수님한테 웃지 마세요. 나한테만 웃어요."], danger: 5 },
          { keys: ["나가자", "나가요", "도망", "빠져"], answer: [["지금 나가면 둘 다 의심받습니다.", "…십 분 뒤에 화장실 가는 척."]], danger: 5 },
          { keys: ["안주", "고기", "치킨"], answer: ["그쪽 앞에 있는 거 다 먹어요. 내가 시킨 겁니다.", "고기 탔습니다. 문자 그만하고 뒤집어요."] }
        ],
        flirt: ["지금 옆에 조교수님 있다니까요.", "…표정 관리 하세요. 다 보입니다.", "그런 말은 회식 끝나고.", ["웃지 마세요.", "…나도 웃음 참는 중입니다."]],
        fallback: ["휴대폰 내려놓으라니까요.", "조교수님이 그쪽 휴대폰 보고 있습니다.", "…짧게 말해요. 지금 위험합니다."]
      },
      jealous: {
        special: [
          { keys: ["미안", "죄송", "잘못"], answer: [["…뭘 잘못했는지는 압니까?", "됐습니다. 알면 됐어요."], "사과는 받겠습니다. 칸쵸는 안 받겠습니다."], love: 6 },
          { keys: ["질투", "삐졌", "삐진", "화났", "화나"], answer: ["질투 아닙니다.", ["삐진 거 아닙니다.", "…조금."], "화난 거 아닙니다. 그냥 칸쵸가 싫어졌을 뿐입니다."], love: 3 },
          { keys: ["밖에없", "밖에 없", "선생님만", "수정쌤밖에", "너밖에", "당신밖에"], answer: [["……알고 있습니다.", "그래도 한 번 더 들으니까 좋네요."]], love: 8 },
          { keys: ["칸쵸", "과자"], answer: ["그 이름 꺼내지 마세요. 오늘은.", "칸쵸는 이제 나한테만 받아요."] },
          { keys: ["조원진", "조교수", "교수님"], answer: ["조교수님은 원래 다 잘해 줍니다. 그쪽한테만 그런 거 아닙니다.", "그 사람 얘기는 오늘 그만."], love: -3 }
        ],
        flirt: [["…그런 말로 넘어갈 거라 생각했습니까.", "넘어가 주겠습니다."], "말로 하지 말고 내일 행동으로 하세요.", ["…치사하게.", "그런 말 하면 화를 못 내잖습니까."]],
        fallback: ["…그래서요.", "할 말 그거뿐입니까?", "내일 얘기하죠."]
      },
      weekend: {
        special: [
          { keys: ["영화", "극장", "넷플"], answer: [["영화 좋습니다.", "의학 드라마만 아니면."]] },
          { keys: ["바다", "여행", "강릉", "부산"], answer: [["바다… 당일치기로 가능합니까?", "콜 오면 바로 돌아와야 합니다."]] },
          { keys: ["카페", "커피", "디저트"], answer: ["바나나 라떼 파는 데로 가죠.", "카페 좋습니다. 구석 자리로."] },
          { keys: ["놀이공원", "롯데월드", "에버랜드"], answer: [["놀이공원은… 사람 많은데.", "모자 쓰고 가면 괜찮겠네요."]] },
          { keys: ["집", "우리집", "집데이트"], answer: [["…집이요?", "청소부터 하고 연락하겠습니다."]] },
          { keys: ["맛집", "밥", "먹으러", "고기", "파스타"], answer: ["맛집은 그쪽이 찾아요. 나는 바나나우유만 압니다.", "밥 먹고, 바나나우유 마시고. 완벽한 코스네요."] },
          { keys: ["산책", "공원", "한강", "드라이브"], answer: [["걷는 거 좋습니다.", "병원 아닌 데서 손 잡고 걸어 보고 싶었으니까."]] },
          { keys: ["아무데나", "아무 데나", "몰라", "글쎄"], answer: ["아무 데나는 없습니다. 하나 골라요.", "그럼 내가 정하죠. 이의 없기."] },
          { keys: ["어디", "뭐할", "뭐 할"], answer: [["나는 그쪽 가고 싶은 데.", "…영화, 바다, 카페. 골라 봐요."], "병원만 아니면 어디든 좋습니다."] }
        ],
        flirt: ["…주말까지 못 기다리겠네요. 방금 그 말 때문에.", ["나도요.", "주말에 직접 말해 줘요."]],
        fallback: ["다른 데는요?", "그것도 좋은데, 하나 더 말해 봐요.", "음… 고민해 보죠."]
      },
      night: {
        special: [
          { keys: ["잘자", "잘 자", "굿나잇", "자야", "졸려"], answer: [["잘 자요.", "…꿈에 나오지 마세요. 잠 설치니까."]] },
          { keys: ["오늘하루", "오늘 하루", "하루어땠", "하루 어땠", "오늘어땠", "오늘 어땠"], answer: ["오늘 하루, 그쪽 덕분에 버텼습니다."] }
        ],
        flirt: ["…나도요.", "그런 말은 직접 하세요. 내일.", "자기 전에 그런 말 하면 잠 못 잡니다."],
        fallback: ["그래서요?", "…계속 말해요. 듣고 있으니까.", "음."]
      }
    },

    watcher: {
      keys: ["조원진", "조교수", "원진"],
      answer: ["지금 나랑 문자하면서 조교수님 얘기를 합니까.", "조교수님 얘기는 내일 하죠. …지금은 말고.", "그 사람 눈치 백 단입니다. 조심하세요."]
    },
    love: [["……", "그 말, 문자로 처음 들으니까 이상하네요.", "…나도 사랑합니다. 됐죠."], ["사랑한다는 말은 아껴 써요.", "…그래도 한 번 더 해도 됩니다."]],
    praise: ["…아부입니까?", ["예쁘다는 말 처음 들어 봅니다.", "거짓말이에요. 그쪽한테 처음 들어 봅니다."], "알고 있습니다. (농담입니다)"],
    topics: [
      { keys: ["어디가좋", "어디가 좋", "왜좋아", "왜 좋아", "뭐가좋", "뭐가 좋", "언제부터"], answer: [["…메스를 건네던 손이 안 떨려서.", "이건 나중에 다시 묻지 마세요. 한 번만 말합니다."], ["처음엔 그냥 성실한 인턴이었는데.", "…바나나우유를 너무 정확하게 사 와서."]], love: 6 },
      { keys: ["첫인상", "처음만났", "처음 만났", "첫만남", "로비"], answer: [["첫인상이요?", "지각할 것 같은 인턴. …정확했죠."]] },
      { keys: ["고백"], answer: ["고백은 그쪽이 먼저 했습니다. 기억하죠.", "…그날 옥상, 바람 많이 불었습니다."] },
      { keys: ["딸기우유", "초코우유", "커피우유"], answer: ["딸기우유는 배신입니다.", "바나나 말고 다른 우유는… 인정 못 합니다."] },
      { keys: ["커피", "아메리카노", "라떼"], answer: ["커피는 조교수님 담당입니다. 나는 바나나우유.", "커피 마시면 손 떨립니다. 수술 전엔 안 마셔요."] },
      { keys: ["케이크", "아이스크림", "빵", "디저트", "초콜릿"], answer: ["단 거 좋아합니다. …비밀로 해요.", "바나나 들어간 거면 다 좋습니다."] },
      { keys: ["메스"], answer: ["메스 건네는 손, 많이 늘었습니다.", "메스 얘기하니까 그쪽 처음 수술방 들어온 날 생각나네요."] },
      { keys: ["읽씹", "답장늦", "답장 늦", "왜답", "왜 답"], answer: ["수술 중이었습니다. 읽씹 아닙니다.", "…답장 고민하느라 늦었습니다."] },
      { keys: ["바빠", "바쁘"], answer: ["바빠도 문자는 봅니다.", "바쁜 건 그쪽이 더 바쁘죠. 인턴이니까."] },
      { keys: ["연락", "카톡"], answer: ["연락은 퇴근 후에만. 규칙입니다.", "카톡 프로필 사진 바꾸지 마세요. 들킵니다."] },
      { keys: ["잠이안", "잠이 안", "새벽", "못자", "못 자"], answer: [["잠이 안 옵니까.", "…나도요. 이상하게 오늘은."], "새벽엔 자야 합니다. 의사도 사람이에요."] },
      { keys: ["노을", "야경", "밤하늘", "비오는날", "비 오는 날"], answer: ["그런 건 같이 봐야 의미 있습니다.", "옥상에서 보면 잘 보입니다. …다음에 같이."] },
      { keys: ["목소리"], answer: ["목소리는 내일 직접 들려주세요."] },
      { keys: ["편지", "쪽지", "포스트잇"], answer: ["쪽지는 다 읽고 버립니다. …거짓말입니다. 다 모아 둡니다."] },
      { keys: ["도시락"], answer: ["도시락, 또 싸 오면 이번엔 내가 후식 두 개 가져가죠."] },
      { keys: ["월요일", "출근하기싫", "출근하기 싫", "일하기싫", "일하기 싫"], answer: ["출근하기 싫어도 와요. 내가 있으니까.", "…나도 싫습니다. 그래도 그쪽 보러 갑니다."] },
      { keys: ["휴가", "연차"], answer: ["휴가 맞춰 쓰면 들킵니다. 하루 차이로 씁시다."] },
      { keys: ["운전", "차 있", "차있"], answer: ["운전은 내가 합니다. 그쪽은 조수석."] },
      { keys: ["의사", "선생님이라"], answer: ["의사라서 좋은 거 하나. 그쪽 아프면 바로 알아봅니다."] },
      { keys: ["수정아", "수정씨", "수정 씨", "자기야", "수정이"], answer: [["……방금 뭐라고 불렀습니까.", "한 번만 더 불러 봐요."], ["이름으로 부르는 건 반칙입니다.", "…병원 밖에서만 허락합니다."]], love: 6 },
      { keys: ["반말", "말 놓", "말놓"], answer: [["반말은… 아직 연습 중입니다.", "…잘 자, 라고 하면 됩니까."]] },
      { keys: ["앞머리", "미용실", "염색", "헤어", "머리잘", "머리 잘"], answer: ["머리 잘랐습니까? 내일 확인하겠습니다.", "…어떤 머리든 상관없습니다. 그쪽이니까."] },
      { keys: ["퇴근", "칼퇴"], answer: ["퇴근했으면 쉬어요. 차트 생각 금지.", ["퇴근길 조심해요.", "도착하면 문자. 이건 명령입니다."]] },
      { keys: ["당직", "야근", "밤샘", "오프"], answer: ["당직이면 커피 대신 바나나우유. 속 버립니다.", ["오프 날엔 병원 생각 하지 마세요.", "…내 생각은 해도 됩니다."]] },
      { keys: ["데이트"], answer: ["데이트는 병원 반경 5km 밖에서.", "데이트 코스는 그쪽이 짜요. 난 따라갑니다."] },
      { keys: ["손잡", "손 잡"], answer: ["3초 규칙, 아직 유효합니다.", ["손은… 내일 비상계단에서.", "…4초로 늘려 주죠."]] },
      { keys: ["꿈꿨", "꿈 꿨", "꿈에", "악몽"], answer: [["꿈에 내가 나왔습니까?", "…무슨 역할이었는지는 안 물어보겠습니다."], "꿈은 꿈입니다. 진짜는 내일 병원에 있으니까."] },
      { keys: ["무서", "귀신", "공포"], answer: ["무서우면 불 켜고 자요.", "병원에서 수술도 하는 사람이 뭐가 무섭습니까."] },
      { keys: ["공부", "시험", "논문", "외우"], answer: ["공부하다 모르는 거 있으면 물어보세요. 문자로 말고 내일.", "열심히 하네요. …칭찬입니다."] },
      { keys: ["선물"], answer: ["선물은 필요 없습니다. …바나나우유면 됩니다.", ["선물 받으면 뭘로 갚아야 할지 고민됩니다.", "그러니까 주세요."]] },
      { keys: ["꽃", "장미"], answer: ["꽃은 병원에 못 가져옵니다. 감염 관리.", "…집으로 보내 주면 받겠습니다."] },
      { keys: ["치킨", "피자", "떡볶이", "라면", "마라탕", "햄버거"], answer: ["야식은 일주일에 한 번.", "그거 먹고 내일 붓기 빼고 오세요."] },
      { keys: ["배불", "다이어트", "살쪘", "살 쪘"], answer: ["다이어트 하지 마세요. 인턴은 체력이 생명입니다.", "지금이 딱 좋습니다. …이건 의학적 소견입니다."] },
      { keys: ["드라마", "예능", "유튜브"], answer: ["드라마는 안 봅니다. 병원이 더 드라마라서.", "추천해 주면 보겠습니다. 의학 드라마 빼고."] },
      { keys: ["게임"], answer: ["게임은 잘 못합니다. 인형뽑기 빼고.", "게임할 시간에 잠이나 자요."] },
      { keys: ["쇼핑", "옷", "코디"], answer: ["옷은 그쪽이 골라 줘요. 나는 매일 가운이라.", "…주말에 입을 옷, 고민 중입니다."] },
      { keys: ["향수", "화장", "립"], answer: ["향수는 병원에서 금지입니다. …주말엔 허락."] },
      { keys: ["엄마", "아빠", "가족", "부모님"], answer: ["가족한테는… 아직 비밀입니다.", "부모님 얘기는 천천히 합시다."] },
      { keys: ["친구"], answer: ["친구한테 말했습니까? …아직 비밀입니다.", "친구 만나는 건 좋습니다. 내 얘기는 빼고."] },
      { keys: ["비밀", "들키", "들킬", "들켰"], answer: ["비밀은 지키라고 있는 겁니다.", ["들키면 어떡하냐고요?", "…그럼 그때 생각합시다. 같이."]] },
      { keys: ["외로", "쓸쓸", "혼자"], answer: [["외로우면 말해요.", "…문자는 언제든 답합니다."]], love: 3 },
      { keys: ["힘들", "지쳐", "울었", "우울", "속상"], answer: [["오늘 많이 힘들었습니까.", "…내일 바나나우유 두 개 사 갈게요. 그거 마시고 버텨요."], ["힘들면 힘들다고 해도 됩니다.", "나한테는."]], love: 4 },
      { keys: ["잘했", "칭찬"], answer: ["잘했습니다. …오늘은 진짜로.", "칭찬은 한 번만 합니다. 저장해 둬요."] },
      { keys: ["혼났", "실수", "망했"], answer: [["실수는 누구나 합니다.", "두 번만 안 하면 됩니다. 내가 봐 줄게요."]], love: 3 },
      { keys: ["전화", "통화", "영통", "페이스톡"], answer: [["전화는 안 됩니다.", "…목소리 들으면 내일 표정 관리가 안 되니까."], "영상통화는 주말에. 화장 지우기 전에."] },
      { keys: ["크리스마스", "연말", "첫눈", "새해"], answer: ["첫눈 오면 옥상 말고 밖에서 봅시다.", "연말엔 당직 안 잡히게 기도하세요."] },
      { keys: ["별이", "별 보", "별보", "달이", "달 보", "달보", "하늘"], answer: ["…창밖 봤습니다. 그쪽도 같은 거 보고 있습니까?"] },
      { keys: ["바보", "멍청"], answer: ["바보는 그쪽입니다.", "…그 바보랑 사귀는 사람은 누구겠습니까."] },
      { keys: ["메롱", "약오르", "약 오르"], answer: ["…메롱은 뭡니까. 몇 살입니까.", "약 안 오릅니다. (조금 오름)"] },
      { keys: ["싫어", "싫다"], answer: ["…진짜 싫습니까?", "싫다는 말은 안 들은 걸로 하겠습니다."], love: -2 },
      { keys: ["나어때", "나 어때", "나예뻐", "나 예뻐", "나멋있", "나 멋있"], answer: [["그걸 왜 나한테 묻습니까.", "…괜찮습니다. 아주."]], love: 3 },
      { keys: ["몇시", "시간", "언제"], answer: ["시간은 내가 정합니다. 12시 반.", "언제든. 근무 시간만 빼고."] },
      { keys: ["외과", "마취과", "인턴"], answer: ["외과 인턴이면 외과 일에 집중하세요. …그리고 나한테도.", "인턴 기간 끝나도 외과 오는 겁니다. 알죠?"] },
      { keys: ["편의점", "매점"], answer: ["매점 바나나우유 재고, 오늘 세 개 남았습니다. 내가 셌습니다."] },
      { keys: ["밥", "배고", "먹", "점심", "저녁"], answer: ["밥은 챙겨 먹고 다닙니까.", "바나나우유는 밥이 아닙니다. 나한테만 해당.", ["뭐 먹었는지 사진 보내요.", "…진짜 보내라는 거 아닙니다. 근무 중이니까."]] },
      { keys: ["졸려", "졸리", "피곤", "잠", "자요"], answer: ["피곤하면 일찍 자요. 내일 수술 있습니다.", "인턴이 졸리면 환자가 위험합니다. 자요."] },
      { keys: ["수술", "메스", "봉합", "환자"], answer: ["수술 얘기는 병원에서.", "봉합 연습은 했습니까?", "오늘 수술, 잘했습니다. …이건 상사로서 하는 말."] },
      { keys: ["뭐해", "뭐 해", "뭐하"], answer: ["차트 보는 중.", "…그쪽 문자 기다리는 중.", "바나나우유 마시는 중."] },
      { keys: ["바나나"], answer: ["바나나우유 얘기는 언제나 환영입니다.", "내일 하나 더 사 오면 용서해 줍니다.", "딸기우유는 배신입니다."] },
      { keys: ["미안", "죄송"], answer: ["…뭘 잘못했는지는 압니까?", "됐습니다. 대신 바나나우유."] },
      { keys: ["고마", "감사", "땡큐"], answer: ["고마운 건 행동으로.", "…별말씀을."] },
      { keys: ["안녕", "하이", "ㅎㅇ", "hi", "hello"], answer: ["안녕하세요, {player} 선생.", "인사는 짧게. 본론은?"] },
      { keys: ["날씨", "비와", "비 와", "추워", "덥", "눈와", "눈 와"], answer: ["우산 챙겨요. 젖으면 감기 걸립니다.", "추우면 가운 안에 하나 더 입어요."] },
      { keys: ["아파", "아프", "감기", "열나", "머리"], answer: [["어디가 아픕니까.", "…지금 갈까요?"], "약 먹고 자요. 내일 내가 직접 봅니다."] },
      { keys: ["심심", "할거없", "할 거 없"], answer: ["심심하면 공부하세요. 내일 회진 때 물어볼 겁니다.", "…나도 심심합니다. 그래서 문자 기다렸습니다."] },
      { keys: ["사진", "셀카"], answer: ["사진은 병원에서 찍지 마세요. 증거 남습니다.", "…한 장만 보내요. 저장은 안 하겠습니다. (거짓말)"] },
      { keys: ["생일", "기념일", "100일", "1일"], answer: ["기념일은 내가 챙깁니다. 그쪽은 몸만 와요.", "사귄 지 며칠 됐는지, 나도 세고 있습니다."] },
      { keys: ["결혼", "프로포즈", "청혼"], answer: [["…진도가 너무 빠릅니다.", "아직 손잡기 3초 단계예요."]] },
      { keys: ["질투", "삐졌", "화났"], answer: ["질투 안 합니다.", "…조금 합니다."] },
      { keys: ["운동", "헬스", "필라테스"], answer: ["운동은 비상계단으로 충분합니다.", "운동 좋네요. 체력이 있어야 당직을 버티죠."] },
      { keys: ["노래", "음악", "플리"], answer: ["음악은 잘 모릅니다. 수술방에선 모니터 소리만 듣죠.", "그쪽이 좋아하는 거 하나 보내요. 들어 볼게요."] },
      { keys: ["강아지", "고양이", "댕댕", "냥"], answer: ["고양이 좋아합니다. …그쪽이랑 좀 닮았습니다."] },
      { keys: ["몇살", "나이", "누나", "언니", "오빠", "형"], answer: ["나이 얘기는 금지입니다.", "호칭은… 아직 선생님으로 합시다."] }
    ],
    short: ["성의가 없네요.", "그게 끝입니까?", "단답은 서운합니다.", "…네, 하고 끝내는 사람이 어딨습니까."],
    emoji: ["이모티콘으로 대답하지 마세요. 말로 해요.", "그 표정 뭡니까.", "…귀엽네요. 이모티콘이."],
    laugh: ["뭐가 웃깁니까.", "…웃지 마세요. 나도 웃기니까.", "ㅋ는 몇 개까지 허용입니까?"],
    long: ["문자가 소설이네요. …끝까지 다 읽었습니다.", "길게 보내도 다 읽습니다. 계속 보내요."],
    english: ["영어로 하면 내가 모를 줄 압니까.", "…발음은 내일 직접 들어 보죠."],
    question: ["그건 만나서 얘기하죠.", "질문이 많네요.", "…비밀입니다.", "글쎄요. 맞혀 봐요."],
    fallback: ["그래서 결론이 뭡니까.", "…문자로는 무슨 말인지 모르겠네요.", "알겠습니다. (사실 잘 모르겠음)", "그쪽은 문자도 인턴 같네요.", "흠. 그렇군요.", "그 말은 내일 얼굴 보고 다시 해요.", "…무슨 뜻인지 3초 고민했습니다. 모르겠습니다.", "그쪽 문자는 해석이 필요하네요.", "네. (이해했다는 뜻 아님)"],
    repeat: ["아까 했잖습니까, 그 말.", "같은 말 두 번. 복사했습니까?"],
    empty: "…빈 문자는 왜 보냅니까?",
    rude: "…말 예쁘게 하세요."
  },

  wonjin: {
    secrets: [
      { id: "sandwich", keys: ["샌드위치", "딸기"], answer: ["역시. 말 안 해도 아네.", "내일 당직실 냉장고에 넣어 둬요. 이름은 쓰지 말고."] },
      { id: "blanket", keys: ["담요", "이불"], answer: ["…가져다줄 거예요?", "그럼 당직실 문 안 잠글게요."] },
      { id: "stairs", keys: ["비상계단", "계단"], answer: ["정답. 거기가 우리 명당이에요.", "주말엔 비상계단 말고 진짜 계단. 남산 어때요?"] },
      { id: "firsttext", keys: ["요즘애들", "요즘 애들", "저녁먹었", "저녁 먹었"], answer: ["…그걸 기억하네.", "사실 그거, 인턴 선생 좋아하는 거 물어보려고 돌려 말한 거예요."] },
      { id: "heart", keys: ["심박수", "심전도", "심장", "맥박"], answer: ["기억하네.", "그때 인턴 선생 심박수, 내가 아직도 외우고 있어요. 꽤 빨랐거든."] },
      { id: "nickname", keys: ["원진", "언니", "애기", "자기"], answer: ["…좋아. 그걸로 해요.", "대신 병원에선 절대 금지. 계선생 앞에선 특히."] }
    ],
    secretAgain: ["그 얘기는 아까 했잖아요.", "같은 말 또 하면 나 설레는 거 줄어요."],
    curtWorry: [["……화났어요?", "내가 뭐 잘못했으면 말로 해요."], ["답장 왜 이렇게 짧아.", "…무슨 일 있어요?"], ["ㅇㅇ이 뭐야.", "기분 안 좋아? 비상계단 올래요?"]],
    curtMirror: [["ㅇㅇ.", "…어때, 이렇게 받으니까."], ["ㅇㅋ.", "(나도 할 줄 알아)"], ["응.", "……."]],
    curtHurt: [["…알았어요.", "오늘은 그만하자. 나 좀 서운하니까."], ["단답 세 번째.", "나 지금 삐질 거예요. 알아 둬요."]],
    forgot: [["까먹었어요?", "…섭섭하다. 조금."], ["잊어버렸다고?", "그럼 내일 다시 알려 줄게. 직접."], "까먹은 건 봐줄게. 두 번은 안 돼요."],
    ya: [["야?", "여기에 야가 어딨어. 자기야지."], ["야라니.", "…다시 불러 봐. 제대로."], ["야 말고.", "자기야, 해 봐요. 기다릴게."]],
    yes: ["좋은 대답.", ["그럴 줄 알았어요.", "…그래도 들으니까 좋다."], "대답 빠르네."],
    no: ["…그래요?", ["아니라고?", "3초 줄게. 다시 생각해 봐요."], "솔직해서 좋네. 좀 서운하지만."],
    noRemember: ["기억 안 나요? …힌트는 없어요.", "잘 생각해 봐요. 우리 둘만 아는 거야."],
    myName: ["자기 이름은 왜 보내요.", "{player}. …나도 불러 봤어요."],
    number: ["숫자는 뭐예요. 암호?", "숫자 말고 말로 해요."],
    loveAgain: [["또 그 말이야.", "…몇 번째인지 세고 있어요."], ["어제도 들었는데.", "오늘도 들으니까… 좋네."]],
    rudeAgain: "…두 번째예요. 세 번째는 없어.",
    breakup: ["……장난이죠?", ["방금 거 못 본 걸로 할게요.", "다시 말해 봐요."]],

    contexts: {
      morning: {
        special: [
          { keys: ["출근", "가는중", "가는 중", "지하철", "버스"], answer: ["천천히 와요. 커피 사 놓을게.", "뛰지 마요. 넘어지면 내가 마취해야 돼."] },
          { keys: ["지각", "늦잠", "늦었"], answer: [["지각?", "…아침 회의 내가 좀 길게 끌어 줄게요."]] },
          { keys: ["굿모닝", "좋은아침", "좋은 아침", "잘잤", "잘 잤"], answer: ["좋은 아침. 오늘은 진짜 좋은 아침이네.", ["잘 잤어요.", "꿈에 인턴 선생 나와서 좀 피곤하긴 한데."]] }
        ],
        flirt: ["아침부터 무슨 그런 말을.", ["…나도.", "출근해서 봐요."], "아침엔 심박수 올리지 마요."],
        fallback: ["출근이나 해요.", "아침엔 짧게. 나 회의 들어가요.", "음, 이따 봐요."]
      },
      party: {
        special: [
          { keys: ["술", "소주", "맥주", "건배", "취해", "취했"], answer: ["술 그만 마셔요. 얼굴에 다 티나.", "취한 척하지 마요. 계선생이 데려다준다고 할걸."] },
          { keys: ["계수정", "계선생", "옆자리", "옆에"], answer: ["알아요. 계선생 지금 너 휴대폰 보고 있어.", "계선생 쪽으로 웃지 마. 나한테만 웃어요."], danger: 5 },
          { keys: ["나가자", "나가요", "도망", "빠져"], answer: [["지금 둘이 나가면 바로 들켜요.", "…나 먼저 나가고, 너 오 분 뒤에."]], danger: 5 },
          { keys: ["안주", "고기", "치킨"], answer: ["고기 탄다. 폰 내려놓고 뒤집어요.", "인턴 선생 앞에 있는 거 다 먹어. 내가 시킨 거야."] }
        ],
        flirt: ["표정 관리. 계선생이 보고 있다니까.", "…지금 웃으면 다 들켜요.", "그런 말은 비상계단에서 해요.", ["웃지 마요.", "…나도 지금 웃음 참는 중이니까."]],
        fallback: ["폰 내려놔요.", "계선생 눈치 봐요. 지금 위험해.", "짧게 짧게."]
      },
      jealous: {
        special: [
          { keys: ["미안", "죄송", "잘못"], answer: [["뭐가 미안한데요.", "…알면 됐어요."], "사과는 받을게요. 바나나우유는 안 받고."], love: 6 },
          { keys: ["질투", "삐졌", "삐진", "화났", "화나"], answer: ["질투 아니에요.", ["안 삐졌어요.", "…조금."], "내가 질투를 왜 해. 바나나우유가 뭐라고."], love: 3 },
          { keys: ["밖에없", "밖에 없", "교수님만", "너밖에", "당신밖에", "원진밖에"], answer: [["……알아요.", "근데 한 번 더 들으니까 좋네."]], love: 8 },
          { keys: ["바나나", "우유"], answer: ["그 얘기 하지 마요. 오늘은.", "바나나우유는 이제 나한테만 받아요."] },
          { keys: ["계수정", "계선생"], answer: ["계선생은 원래 다 잘해 줘요. 너한테만 그런 거 아니야.", "그 사람 얘기는 오늘 그만."], love: -3 }
        ],
        flirt: [["…그런 말로 넘어갈 줄 알았어요?", "넘어가 줄게."], "말로만 하지 말고 내일 커피로 보여 줘요.", ["치사하게.", "그런 말 하면 화를 못 내잖아."]],
        fallback: ["…그래서요.", "할 말 그거예요?", "내일 얘기해요."]
      },
      weekend: {
        special: [
          { keys: ["영화", "극장", "넷플"], answer: [["영화 좋다.", "무서운 거 보자. 인턴 선생 심박수 재 보게."]] },
          { keys: ["바다", "여행", "강릉", "부산"], answer: [["바다 좋네.", "콜 오면 바로 돌아와야 하는 거, 알죠?"]] },
          { keys: ["카페", "커피", "디저트"], answer: ["카페 가면 이번엔 내가 타 줄게요. 아, 거긴 직원이 타는구나.", "투샷 되는 데로."] },
          { keys: ["놀이공원", "롯데월드", "에버랜드"], answer: [["놀이공원?", "…내 나이에? 좋아요. 대신 머리띠는 안 해."]] },
          { keys: ["집", "우리집", "집데이트"], answer: [["…집?", "그럼 샌드위치는 인턴 선생이 만들어요."]] },
          { keys: ["맛집", "밥", "먹으러", "고기", "파스타"], answer: ["밥은 내가 살게요. 인턴 월급 뻔하니까.", "맛있는 거 먹으러 가자. 메뉴는 인턴 선생이 골라."] },
          { keys: ["산책", "공원", "한강", "드라이브"], answer: [["드라이브 하자.", "운전은 내가 해. 인턴 선생은 옆에서 노래만 틀어요."]] },
          { keys: ["아무데나", "아무 데나", "몰라", "글쎄"], answer: ["아무 데나가 제일 어려운 거 알죠?", "그럼 내가 정한다. 반박 금지."] },
          { keys: ["어디", "뭐할", "뭐 할"], answer: [["인턴 선생 가고 싶은 데.", "영화든 바다든 드라이브든, 말만 해요."], "병원만 아니면 다 좋아요."] }
        ],
        flirt: ["…주말까지 어떻게 기다려.", ["나도.", "주말에 직접 말해 줘요."]],
        fallback: ["다른 데는?", "그것도 좋은데, 하나만 더.", "음… 생각해 볼게요."]
      },
      night: {
        special: [
          { keys: ["잘자", "잘 자", "굿나잇", "자야", "졸려"], answer: [["잘 자요.", "꿈에는 계선생 말고 나만 나와요."]] },
          { keys: ["오늘하루", "오늘 하루", "하루어땠", "하루 어땠", "오늘어땠", "오늘 어땠"], answer: ["오늘 하루, 인턴 선생 덕분에 버텼어요."] }
        ],
        flirt: [["…방금 봤잖아요.", "근데 나도."], "그런 말 하면 나 잠 못 자요.", "내일 직접 말해 줘요. 그럼 믿을게."],
        fallback: ["그래서요?", "…계속 말해 봐요. 듣고 있으니까.", "음."]
      }
    },

    watcher: {
      keys: ["계수정", "계선생"],
      answer: ["나랑 문자하면서 계선생 얘기를 해요?", "계선생은 눈치가 너무 빨라. 조심해요.", "…계선생이 더 좋아요? 농담이에요."]
    },
    love: [["……", "그 말 문자로 들으니까 이상하다.", "…나도 사랑해요. 됐죠?"], ["사랑한다는 말은 아껴 써요.", "…근데 한 번 더는 괜찮아."]],
    praise: ["아부하는 거 내 취향 아니라니까.", ["멋있다는 말 오랜만에 듣네.", "…한 번 더 해 봐요."], "알아요. (농담)"],
    topics: [
      { keys: ["어디가좋", "어디가 좋", "왜좋아", "왜 좋아", "뭐가좋", "뭐가 좋", "언제부터"], answer: [["…샌드위치에 딸기 넣는 사람 처음 봤거든.", "이건 한 번만 말해요."], ["처음엔 그냥 외과에서 쫓겨난 인턴이었는데.", "…심박수 잴 때 너무 솔직하더라."]], love: 6 },
      { keys: ["첫인상", "처음만났", "처음 만났", "첫만남"], answer: [["첫인상?", "외과에서 쫓겨나고도 씩씩한 인턴. …좀 귀여웠어요."]] },
      { keys: ["고백"], answer: ["고백은 인턴 선생이 먼저 했잖아요. 옥상에서.", "…그날 노을 진짜 예뻤는데."] },
      { keys: ["능이백숙", "백숙"], answer: ["능이백숙은 내가 더 잘 먹는다니까.", "주말에 백숙 먹으러 갈래요? 내가 살게."] },
      { keys: ["바나나우유"], answer: ["바나나우유는 계선생 거. 우리는 커피.", "…바나나우유 얘기하면 계선생 생각나서 싫어요."] },
      { keys: ["케이크", "아이스크림", "빵", "디저트", "초콜릿"], answer: ["단 거? 오늘은 좋아요.", "생크림 들어간 거면 다 좋아. 샌드위치 생각나서."] },
      { keys: ["읽씹", "답장늦", "답장 늦", "왜답", "왜 답"], answer: ["마취 중이었어요. 읽씹 아니야.", "…답장 고민하느라 늦었어요."] },
      { keys: ["바빠", "바쁘"], answer: ["바빠도 문자는 봐요.", "인턴이 나보다 바쁘지 뭐."] },
      { keys: ["연락", "카톡"], answer: ["연락은 퇴근 후에. 규칙.", "카톡 프사 바꾸지 마요. 계선생 다 봐."] },
      { keys: ["잠이안", "잠이 안", "새벽", "못자", "못 자"], answer: [["잠 안 와요?", "…나도. 이상하게 오늘은."], "새벽엔 자요. 마취과 의사가 하는 말이니까 믿어요."] },
      { keys: ["노을", "야경", "밤하늘", "비오는날", "비 오는 날"], answer: ["그런 건 같이 봐야지.", "옥상에서 보면 잘 보여요. 다음에 같이 가요."] },
      { keys: ["목소리"], answer: ["목소리는 내일 비상계단에서 들려줘요."] },
      { keys: ["편지", "쪽지", "포스트잇"], answer: ["포스트잇 아직 갖고 있죠? …나도 인턴 선생 거 갖고 있어요."] },
      { keys: ["월요일", "출근하기싫", "출근하기 싫", "일하기싫", "일하기 싫"], answer: ["출근하기 싫어도 와요. 커피 타 놓을게.", "…나도 싫어. 근데 인턴 선생 보러 가요."] },
      { keys: ["휴가", "연차"], answer: ["휴가 같이 쓰면 계선생이 바로 눈치채요. 하루 차이로."] },
      { keys: ["운전", "차 있", "차있"], answer: ["운전은 내가. 인턴 선생은 옆에서 길만 알려 줘요."] },
      { keys: ["의사", "교수님이라"], answer: ["교수라서 좋은 거 하나. 인턴 선생 시간표 다 알아."] },
      { keys: ["메스", "외과"], answer: ["외과 얘기는 금지. 계선생 생각나니까.", "메스보다 마취가 더 섬세한 거 알죠?"] },
      { keys: ["원진아", "원진씨", "원진 씨", "자기야", "원진이"], answer: [["……방금 나 이름으로 불렀어요?", "한 번 더 해 봐요."], ["이름으로 부르는 거 반칙.", "…병원 밖에서만 허락."]], love: 6 },
      { keys: ["반말", "말 놓", "말놓"], answer: [["반말? 해 봐요.", "…나는 이미 반쯤 하고 있는데."]] },
      { keys: ["앞머리", "미용실", "염색", "헤어", "머리잘", "머리 잘"], answer: ["머리 했어요? 내일 확인할게.", "…어떤 머리든 상관없어. 인턴 선생이니까."] },
      { keys: ["퇴근", "칼퇴"], answer: ["퇴근했으면 쉬어요. 병원 생각 금지.", ["퇴근길 조심.", "도착하면 문자해요. 이건 교수 명령."]] },
      { keys: ["당직", "야근", "밤샘", "오프"], answer: ["당직이면 당직실 담요 꼭 덮어요.", ["오프 날엔 병원 생각 하지 마요.", "…내 생각은 해도 되고."]] },
      { keys: ["데이트"], answer: ["데이트는 병원 반경 5km 밖에서.", "데이트 코스 짜 와요. 나 따라갈게."] },
      { keys: ["손잡", "손 잡"], answer: ["손은 비상계단에서만.", ["손 잡고 싶어요?", "…내일 10분 일찍 와요."]] },
      { keys: ["꿈꿨", "꿈 꿨", "꿈에", "악몽"], answer: [["꿈에 내가 나왔어요?", "…좋은 역할이었길."], "꿈 말고 내일 진짜로 봐요."] },
      { keys: ["무서", "귀신", "공포"], answer: ["무서우면 불 켜고 자요. 아니면 문자하든가.", "당직실이 더 무서워요. 나 매일 거기서 자."] },
      { keys: ["공부", "시험", "논문", "외우"], answer: ["공부하다 모르는 거 있으면 물어봐요. 마취는 내 전공이니까.", "열심히 하네. …칭찬이에요."] },
      { keys: ["선물"], answer: ["선물은 필요 없어요. …커피면 돼.", ["선물 받으면 나도 줘야 하잖아.", "그러니까 줘요."]] },
      { keys: ["꽃", "장미"], answer: ["꽃은 병원 반입 금지. …집으로 보내요.", "꽃 받아 본 지 오래됐네."] },
      { keys: ["치킨", "피자", "떡볶이", "라면", "마라탕", "햄버거"], answer: ["야식은 나랑 같이 먹을 때만.", "그거 먹고 내일 붓기 빼고 와요."] },
      { keys: ["배불", "다이어트", "살쪘", "살 쪘"], answer: ["다이어트 하지 마요. 인턴은 체력이 생명.", "지금이 딱 좋아요. …이건 교수 소견."] },
      { keys: ["드라마", "예능", "유튜브"], answer: ["드라마는 잘 안 봐요. 병원이 더 드라마라.", "추천해 줘요. 당직 때 볼게."] },
      { keys: ["게임"], answer: ["게임은 잘 못해. 가르쳐 줄래요?", "게임할 시간에 잠이나 자요."] },
      { keys: ["쇼핑", "옷", "코디"], answer: ["옷은 인턴 선생이 골라 줘요. 나 매일 가운이야.", "…주말에 뭐 입을지 고민 중이에요."] },
      { keys: ["향수", "화장", "립"], answer: ["향수 뿌리면 병원에서 다 티나요. …주말엔 좋고."] },
      { keys: ["엄마", "아빠", "가족", "부모님"], answer: ["가족한테는 아직 비밀이죠?", "부모님 얘기는 천천히 해요."] },
      { keys: ["친구"], answer: ["친구한테 말했어요? …아직 비밀이에요.", "친구 만나는 건 좋은데, 내 얘기는 빼고."] },
      { keys: ["비밀", "들키", "들킬", "들켰"], answer: ["비밀은 지키라고 있는 거예요.", ["들키면 어떡하냐고?", "…그럼 그때 같이 생각해요."]] },
      { keys: ["외로", "쓸쓸", "혼자"], answer: [["외로우면 말해요.", "…문자는 언제든 답할게."]], love: 3 },
      { keys: ["힘들", "지쳐", "울었", "우울", "속상"], answer: [["오늘 많이 힘들었어요?", "…내일 커피는 내가 타 줄게. 그거 마시고 버텨요."], ["힘들면 힘들다고 해도 돼요.", "나한테는."]], love: 4 },
      { keys: ["잘했", "칭찬"], answer: ["잘했어요. …오늘은 진짜로.", "칭찬은 한 번만. 저장해 둬요."] },
      { keys: ["혼났", "실수", "망했"], answer: [["실수는 누구나 해요.", "두 번만 안 하면 돼. 내가 옆에서 볼게."]], love: 3 },
      { keys: ["전화", "통화", "영통", "페이스톡"], answer: [["전화는 안 돼요.", "…목소리 들으면 내일 표정 관리 안 되니까."], "영상통화는 주말에."] },
      { keys: ["크리스마스", "연말", "첫눈", "새해"], answer: ["첫눈 오면 비상계단 말고 밖에서 봐요.", "연말엔 당직 안 잡히게 기도해요. 나도 할게."] },
      { keys: ["별이", "별 보", "별보", "달이", "달 보", "달보", "하늘"], answer: ["…창밖 봤어요. 인턴 선생도 같은 거 보고 있어요?"] },
      { keys: ["바보", "멍청"], answer: ["바보는 인턴 선생이지.", "…그 바보랑 사귀는 사람은 누굴까."] },
      { keys: ["메롱", "약오르", "약 오르"], answer: ["…메롱은 뭐예요. 몇 살이야.", "약 안 올라요. (조금 오름)"] },
      { keys: ["싫어", "싫다"], answer: ["…진짜 싫어요?", "싫다는 말은 못 들은 걸로 할게요."], love: -2 },
      { keys: ["나어때", "나 어때", "나예뻐", "나 예뻐", "나멋있", "나 멋있"], answer: [["그걸 왜 나한테 물어요.", "…괜찮아. 아주."]], love: 3 },
      { keys: ["몇시", "시간", "언제"], answer: ["시간은 내가 정해요. 계선생 순찰 없는 시간.", "언제든. 수술 시간만 빼고."] },
      { keys: ["외과", "마취과", "인턴"], answer: ["마취과 인턴이면 마취과에 집중. …그리고 나한테도.", "외과로 돌아가고 싶다고 하면 섭섭할 거예요."] },
      { keys: ["편의점", "매점"], answer: ["매점 가면 바나나우유 말고 커피 사 와요. 그게 내 거."] },
      { keys: ["밥", "배고", "먹", "점심", "저녁"], answer: ["뭐 먹을래요. 퇴근하고 사 줄게요.", "아직 안 먹었어요? 요즘 애들은 밥을 안 먹나.", ["밥 먹었어요?", "안 먹었으면 지금 먹어요. 명령."]] },
      { keys: ["졸려", "졸리", "피곤", "잠", "자요"], answer: ["졸리면 자요. 내일 마취 걸린 사람처럼 졸지 말고.", "피곤하면 내 생각 말고 자요."] },
      { keys: ["커피", "아메리카노", "라떼", "샷"], answer: ["커피 얘기 나오니까 또 마시고 싶네.", "내일 커피, 인턴 선생이 타 주는 거죠?", "투샷. 잊지 마요."] },
      { keys: ["수술", "마취", "모니터", "환자"], answer: ["수술 얘기는 병원에서 해요.", "환자 심박수보다 인턴 선생 심박수가 더 걱정이에요.", "오늘 잘했어요. …이건 교수로서 하는 말."] },
      { keys: ["뭐해", "뭐 해", "뭐하"], answer: ["논문 보는 척하는 중.", "…인턴 선생 문자 기다리는 중.", "커피 마시는 중. 세 잔째."] },
      { keys: ["미안", "죄송"], answer: ["뭐가 미안한데요.", "됐어요. 대신 내일 커피."] },
      { keys: ["고마", "감사", "땡큐"], answer: ["고마우면 내일 일찍 와요.", "…별걸 다."] },
      { keys: ["안녕", "하이", "ㅎㅇ", "hi", "hello"], answer: ["안녕, 인턴 선생.", "인사만 하려고 문자했어요?"] },
      { keys: ["날씨", "비와", "비 와", "추워", "덥", "눈와", "눈 와"], answer: ["추우면 내 가디건 빌려 줄게요. 사물함에 있어.", "우산 없으면 말해요. 같이 쓰면 되니까."] },
      { keys: ["아파", "아프", "감기", "열나", "머리"], answer: [["어디 아파요?", "…지금 갈까?"], "약 먹고 자요. 내일 내가 직접 봐 줄게."] },
      { keys: ["심심", "할거없", "할 거 없"], answer: ["심심하면 마취 약물 용량 외워요.", "…나도 심심해. 그래서 문자 기다렸어요."] },
      { keys: ["사진", "셀카"], answer: ["사진은 병원에서 찍지 마. 증거 남아요.", "한 장만 보내요. 저장은 안 할게. (거짓말)"] },
      { keys: ["생일", "기념일", "100일", "1일"], answer: ["기념일은 내가 챙겨요. 인턴 선생은 몸만 와.", "사귄 지 며칠인지 나도 세고 있어요."] },
      { keys: ["결혼", "프로포즈", "청혼"], answer: [["…진도 빠르네.", "일단 비상계단부터 졸업하고."]] },
      { keys: ["질투", "삐졌", "화났"], answer: ["질투 안 해요.", "…조금 해요."] },
      { keys: ["운동", "헬스", "필라테스"], answer: ["운동은 비상계단으로 충분해.", "운동 좋네. 체력 있어야 당직 버텨요."] },
      { keys: ["노래", "음악", "플리"], answer: ["노래 추천해 줘요. 당직실에서 들을게.", "인턴 선생 취향 궁금하네. 하나 보내 봐요."] },
      { keys: ["강아지", "고양이", "댕댕", "냥"], answer: ["강아지 좋아해요. …인턴 선생 좀 닮았어."] },
      { keys: ["몇살", "나이", "누나", "언니", "오빠", "형"], answer: ["나이 얘기 금지.", "호칭은… 밖에서 정하자고 했잖아요."] },
      { keys: ["샌드", "요리"], answer: ["인턴 선생 요리 실력은 이미 검증됐어요."] }
    ],
    short: ["단답이네.", "그게 다예요?", "…응, 하고 끝내는 사람이 어딨어.", "요즘 애들은 문자를 이렇게 하나."],
    emoji: ["이모티콘 말고 말로 해요.", "그 표정 뭐예요.", "…귀엽네. 이모티콘이."],
    laugh: ["뭐가 웃겨요.", "…웃는 거 상상돼서 나도 웃기네.", "ㅋ 몇 개까지 봐줘야 돼요?"],
    long: ["문자가 논문이네. …끝까지 다 읽었어요.", "길게 보내도 다 읽어요. 더 보내."],
    english: ["영어로 하면 내가 모를 줄 알고.", "발음은 내일 직접 들어 볼게요."],
    question: ["그건 만나서 얘기해요.", "글쎄요. 맞혀 봐요.", "…비밀.", "궁금하면 비상계단으로."],
    fallback: ["그래서 결론이 뭐예요.", "…일 안 해요?", "요즘 애들 말은 어렵네.", "음, 그렇구나.", "인턴 선생은 문자도 귀엽게 하네.", "그 말은 내일 비상계단에서 다시 해요.", "…무슨 뜻인지 3초 고민했는데 모르겠다.", "번역기 돌려야 하나.", "응. (이해했다는 뜻 아님)"],
    repeat: ["아까 했잖아요, 그 말.", "복사 붙여넣기 했죠?"],
    empty: "…빈 문자는 왜 보내요?",
    rude: "…말 예쁘게 해요."
  }
};

// 욕·무례한 말 (이 단어가 있으면 읽씹당해요)
const RUDE_WORDS = ["시발", "씨발", "ㅅㅂ", "병신", "ㅂㅅ", "존나", "ㅈㄴ", "개새", "닥쳐", "꺼져", "미친", "ㅁㅊ", "fuck", "닥치"];


// ============================================================
// 5. 게임 상태
// ============================================================
let playerName = "";
let currentRoute = "";
let story = [];
let index = 0;
let love = 0;
let danger = 0;          // 몰래 찍은 사진 (폴라로이드로 크게 보여 주고 사진첩에 저장)
function findPhoto(id) {
  return PHOTOS.find(function (ph) {
    return ph.id === id;
  });
}

function showPhoto(id) {
  const ph = findPhoto(id);
  busy = true;
  savePhoto(id);
  dialogueBox.classList.add("hidden");
  const box = $("photo-scene");
  box.querySelector("img").src = ph.src;
  box.querySelector(".polaroid-caption").textContent = ph.caption;
  flashScreen();
  sfx("shutter");
  box.classList.remove("hidden");
  box.classList.remove("show");
  void box.offsetWidth;
  box.classList.add("show");
  setTimeout(function () {
    box.dataset.ready = "1";
  }, 700);
}

function closePhoto() {
  const box = $("photo-scene");
  if (box.dataset.ready !== "1") {
    return;
  }
  box.dataset.ready = "";
  box.classList.add("hidden");
  dialogueBox.classList.remove("hidden");
  busy = false;
  sfx("next");
  goNext();
}

function loadPhotos() {
  try {
    return JSON.parse(localStorage.getItem("drx_secret_photos") || "[]");
  } catch (e) {
    return [];
  }
}

function savePhoto(id) {
  const list = loadPhotos();
  if (!list.includes(id)) {
    list.push(id);
    showToast("📸 사진첩에 저장!", "사진첩 " + list.length + "/" + PHOTOS.length);
  }
  try {
    localStorage.setItem("drx_secret_photos", JSON.stringify(list));
  } catch (e) {
    // 저장이 안 되는 환경이면 넘어가요
  }
}

function openPhotoAlbum() {
  const got = loadPhotos();
  let html = '<div class="photo-grid">';
  PHOTOS.forEach(function (ph, i) {
    const tilt = i % 2 === 0 ? -3 : 3;
    if (got.includes(ph.id)) {
      html += '<div class="album-polaroid" style="transform: rotate(' + tilt + 'deg)"><img src="' + ph.src + '" alt=""><p>' + ph.caption + "</p></div>";
    } else {
      html += '<div class="album-polaroid locked" style="transform: rotate(' + tilt + 'deg)"><div class="photo-lock">🔒</div><p>' + ph.hint + "</p></div>";
    }
  });
  html += "</div>";
  openPopup("📸 비밀 사진첩 " + got.length + "/" + PHOTOS.length, html);
}

// DAY 카드 (하루가 바뀔 때 크게 보여 줘요)
function showDayCard(line) {
  busy = true;
  const card = $("day-card");
  card.querySelector("b").textContent = line.card;
  card.querySelector("span").textContent = line.sub || "";
  card.classList.remove("hidden", "play");
  void card.offsetWidth;
  card.classList.add("play");
  dialogueBox.classList.add("hidden");
  sfx("sparkle");
  setTimeout(function () {
    card.classList.add("hidden");
    dialogueBox.classList.remove("hidden");
    busy = false;
    goNext();
  }, 2200);
}

// 들킬 위험 (0~100%)
let secretsFound = [];   // 찾은 숨은 단어
let endingChosen = null;
let state = "title";     // title / play / ending
let busy = false;        // 선택지·미니게임·문자 중이면 true
let typing = false;
let typeTimer = null;
let fullText = "";
let mgLine = null;
let mgGame = null;
let flags = {};


// ============================================================
// 6. 화면 상자 찾기
// ============================================================
const $ = (id) => document.getElementById(id);
const game = $("game");
const bg = $("bg");
const character = $("character");
const charImg = $("char-img");
const charPlaceholder = $("char-placeholder");
const dialogueBox = $("dialogue-box");
const nameTag = $("name-tag");
const textBox = $("text");
const nextMark = $("next-mark");
const loveFx = $("love-fx");
const choicesBox = $("choices");
const choiceTitle = $("choice-title");
const choiceList = $("choice-list");
const minigameBox = $("minigame");
const mgTitle = $("mg-title");
const mgInfo = $("mg-info");
const mgArea = $("mg-area");
const mgResult = $("mg-result");
const titleScreen = $("title-screen");
const nameScreen = $("name-screen");
const nameInput = $("name-input");
const endingScreen = $("ending-screen");
const endingTitle = $("ending-title");
const endingScore = $("ending-score");
const endingText = $("ending-text");
const popup = $("popup");
const popupTitle = $("popup-title");
const popupBody = $("popup-body");


// ============================================================
// 7. 화면 크기 맞추기 + 캐릭터 사진 확인
// ============================================================
// 지금 화면이 세로인지 (휴대폰은 키보드가 올라와도 바뀌지 않게 기기 방향으로 판단)
let portraitMode = false;
function isPortrait() {
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  if (isTouch) {
    if (screen.orientation && screen.orientation.type) {
      return screen.orientation.type.indexOf("portrait") === 0;
    }
    if (typeof window.orientation === "number") {
      return Math.abs(window.orientation) !== 90;
    }
  }
  return window.innerHeight > window.innerWidth;
}

function fitGame() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  // 키보드로 타자 치는 중에는 화면 방향을 바꾸지 않아요
  const typingNow = document.activeElement && document.activeElement.tagName === "INPUT";
  if (!typingNow) {
    portraitMode = isPortrait();
  }
  game.classList.toggle("portrait", portraitMode);
  // 세로 화면: 폭 540에 휴대폰 화면 비율만큼 길게 (960~1200) / 가로 화면: 960 x 540
  const gw = portraitMode ? 540 : 960;
  const gh = portraitMode ? Math.max(960, Math.min(1200, Math.round(540 * h / w))) : 540;
  game.style.height = portraitMode ? gh + "px" : "";
  game.style.marginTop = portraitMode ? -gh / 2 + "px" : "";
  const scale = Math.min(w / gw, h / gh);
  game.style.transform = "scale(" + scale + ")";
}
window.addEventListener("resize", fitGame);
window.addEventListener("orientationchange", function () {
  setTimeout(fitGame, 200);
});
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", fitGame);
}
fitGame();

function showCharPlaceholder() {
  charImg.classList.add("hidden");
  charPlaceholder.classList.remove("hidden");
}
charImg.addEventListener("error", showCharPlaceholder);
if (charImg.complete && charImg.naturalWidth === 0) {
  showCharPlaceholder();
}


// ============================================================
// 8. 대사 진행
// ============================================================
function fill(str) {
  return t(str).replaceAll("{player}", playerName);
}

function setBg(key, dim) {
  bg.style.backgroundImage = key ? "url(" + BACKGROUNDS[key] + ")" : "none";
  bg.classList.toggle("dim", !!dim);
}

function typeText(str) {
  clearInterval(typeTimer);
  const chars = Array.from(str);
  fullText = str;
  textBox.textContent = "";
  nextMark.classList.remove("show");
  typing = true;
  let i = 0;
  typeTimer = setInterval(function () {
    i = i + 1;
    textBox.textContent = chars.slice(0, i).join("");
    if (i >= chars.length) {
      finishTyping();
    }
  }, SETTINGS.textSpeed);
}

function finishTyping() {
  clearInterval(typeTimer);
  textBox.textContent = fullText;
  typing = false;
  nextMark.classList.add("show");
}

function showLine() {
  const line = story[index];
  if (line.bonus && !line.bonusUsed) {
    line.bonusUsed = true;
    changeLove(line.bonus);
  }
  // 조건에 안 맞는 줄은 건너뛰기 (호감도 기준, 선택 표시)
  if ((line.minLove !== undefined && love < line.minLove) || (line.ifFlag && !flags[line.ifFlag])) {
    goNext();
    return;
  }
  if (line.card) {
    showDayCard(line);
    return;
  }
  if (line.photo) {
    showPhoto(line.photo);
    return;
  }
  if (line.fx === "flash") {
    flashScreen();
  }
  if (line.bg) {
    setBg(line.bg, line.dim);
  }
  if (line.chat) {
    openChat(line);
    return;
  }
  if (line.char === true) {
    character.classList.remove("hidden");
  }
  if (line.char === false) {
    character.classList.add("hidden");
  }
  let face = line.face;
  // 조원진 루트: 표정을 안 정한 조원진 대사는 호감도에 따라 기본 표정이 바뀌어요
  if (!face && currentRoute === "wonjin" && line.name === "조원진") {
    face = love >= SETTINGS.wonjinSmileLove ? "w_high" : "w_low";
  }
  if (face && FACES[face]) {
    charImg.classList.remove("hidden");
    charPlaceholder.classList.add("hidden");
    charImg.src = FACES[face];
    // 전신 사진(도망)은 크게 띄우고 아래를 대화창 뒤로 숨겨서 상반신만 보이게
    character.classList.toggle("full-body", face === "run");
  }
  let speaker = line.name;
  if (speaker === "player") {
    speaker = playerName;
  }
  nameTag.textContent = speaker ? "♥ " + speaker : "";
  typeText(fill(line.text));
}

function advance() {
  if (state !== "play" || busy) {
    return;
  }
  if (typing) {
    finishTyping();
    return;
  }
  const line = story[index];
  if (line.choices) {
    openChoices(line);
    return;
  }
  if (line.minigame) {
    openMinigame(line);
    return;
  }
  sfx("next");
  goNext();
}

function goNext() {
  if (index < story.length - 1) {
    index = index + 1;
    showLine();
  } else {
    showEnding();
  }
}

function applyResult(result) {
  changeLove(result.love || 0);
  if (result.danger) {
    changeDanger(result.danger);
  }
  if (result.flag) {
    flags[result.flag] = true;
  }
  story.splice(index + 1, 0, ...result.reply);
  goNext();
}

// 들킬 위험 (0~100%) — 화면 왼쪽 위 게이지
function changeDanger(amount) {
  danger = Math.max(0, Math.min(100, danger + amount));
  updateDangerHud();
  const hud = $("danger-hud");
  hud.classList.remove("shake", "calm");
  void hud.offsetWidth;
  hud.classList.add(amount > 0 ? "shake" : "calm");
  if (amount > 0) {
    sfx("mystery");
  }
}

function updateDangerHud() {
  const hud = $("danger-hud");
  hud.querySelector(".danger-fill").style.width = danger + "%";
  hud.querySelector(".danger-num").textContent = danger + "%";
  hud.classList.toggle("high", danger >= RUMOR_DANGER);
  hud.classList.toggle("mid", danger >= PUBLIC_DANGER && danger < RUMOR_DANGER);
}

function changeLove(amount) {
  love = love + amount;
  console.log("현재 호감도:", love);
  if (amount === 0) {
    return;
  }
  sfx(amount > 0 ? "loveUp" : "loveDown");
  loveFx.textContent = (amount > 0 ? "♥ +" : "💔 ") + amount;
  loveFx.classList.toggle("minus", amount < 0);
  loveFx.classList.remove("play");
  void loveFx.offsetWidth;
  loveFx.classList.add("play");
}


// ============================================================
// 9. 선택지
// ============================================================
function openChoices(line) {
  busy = true;
  sfx("sparkle");
  choiceTitle.textContent = fill(line.question || line.text);
  choiceList.innerHTML = "";

  for (const choice of line.choices) {
    const button = document.createElement("button");
    button.textContent = fill(choice.text);
    button.addEventListener("click", function () {
      sfx("select");
      choicesBox.classList.add("hidden");
      dialogueBox.classList.remove("hidden");
      busy = false;
      applyResult(choice);
    });
    choiceList.appendChild(button);
  }

  dialogueBox.classList.add("hidden");
  choicesBox.classList.remove("hidden");
}


// ============================================================
// 10. 미니게임 공통
// ============================================================
function openMinigame(line) {
  busy = true;
  mgLine = line;
  const type = line.minigame.type;
  mgTitle.textContent = t(MG_TEXT[type].title);
  mgInfo.textContent = t(MG_TEXT[type].info);
  mgArea.innerHTML = "";
  mgArea.onclick = null;
  mgResult.textContent = "";
  mgResult.className = "";

  dialogueBox.classList.add("hidden");
  minigameBox.classList.remove("hidden");

  sfx("start");
  mgGame = MINIGAMES[type]();
  mgGame.start();
  if (line.minigame.side) {
    showSideWonjin(line.minigame.side.face, line.minigame.side.text);
  }
}

// result: true(성공) / false(실패) / "normal"(무난, 샌드위치 게임)
function endMinigame(result, why) {
  if (!mgGame) {
    return;
  }
  mgGame.stop();
  mgGame = null;
  mgArea.onclick = null;
  removeSideWonjin();
  const key = result === true ? "success" : result === false ? "fail" : result;
  const label = { success: "★ 성공! ★", fail: "✘ 실패...", normal: "☆ 무난! ☆" }[key];
  mgResult.textContent = t(label) + (why ? " " + t(why) : "");
  mgResult.className = key === "fail" ? "bad" : "ok";
  sfx(key === "success" ? "win" : key === "fail" ? "lose" : "loveUp");

  setTimeout(function () {
    minigameBox.classList.add("hidden");
    dialogueBox.classList.remove("hidden");
    busy = false;
    const outcome = mgLine.minigame[key] || mgLine.minigame.fail;
    mgLine = null;
    applyResult(outcome);
  }, 1300);
}

function showMessage(text, good) {
  mgResult.textContent = text;
  mgResult.className = good ? "ok" : "bad";
}


// 휴대폰용: 미니게임 아래 큰 버튼 하나만 누르면 되도록 (누르는 순간 바로 반응)
function addTapButton(label, onPress, container) {
  const button = document.createElement("button");
  button.className = "tap-btn";
  button.textContent = t(label);
  button.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    if (!mgGame) {
      return;
    }
    if (navigator.vibrate) {
      navigator.vibrate(25);
    }
    onPress();
  });
  (container || mgArea).appendChild(button);
  return button;
}

const TEASE_LINES = ["왜 그렇게 긴장해?", "내가 그렇게 좋아?", "어머, 또 올라간다…", "너 왜 이렇게 심장이 빨리 뛰어?"];

// 미니게임 옆에 조원진 사진 + 말풍선 띄우기 (심박수·샌드위치 공용)
function showSideWonjin(face, text, side) {
  let box = minigameBox.querySelector(".side-wonjin");
  if (!box) {
    box = document.createElement("div");
    box.className = "side-wonjin";
    box.innerHTML = '<div class="side-talk"></div><img alt="">';
    minigameBox.appendChild(box);
  }
  box.classList.toggle("left", side === "left");
  box.querySelector("img").src = FACES[face];
  box.querySelector(".side-talk").textContent = fill(text);
  box.classList.remove("pop");
  void box.offsetWidth;
  box.classList.add("pop");
}

function removeSideWonjin() {
  minigameBox.querySelectorAll(".side-wonjin").forEach(function (el) {
    el.remove();
  });
}


// ============================================================
// 11. 미니게임 공통 도우미
// ============================================================
function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

// 누르고 있는 동안만 반응하는 큰 버튼 (비상계단용)
function addHoldButton(label, onDown, onUp) {
  const button = document.createElement("button");
  button.className = "tap-btn";
  button.textContent = label;
  button.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    if (mgGame) {
      onDown();
    }
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (name) {
    button.addEventListener(name, function () {
      onUp();
    });
  });
  mgArea.appendChild(button);
  return button;
}

function makeTimerBar() {
  const box = document.createElement("div");
  box.className = "timer";
  box.innerHTML = '<div class="timer-fill"></div>';
  mgArea.appendChild(box);
  return box.querySelector(".timer-fill");
}


// ============================================================
// 12. 미니게임 ① 비상계단 잠입 (무궁화 꽃이 피었습니다)
// ============================================================
function makeStairsGame() {
  const S = SETTINGS.stairs;
  const cfg = mgLine.minigame;
  const TRACK = 470;
  let pos = 0;
  let holding = false;
  let caught = 0;
  let phase = "safe";
  let phaseEnd = 0;
  let lastCatch = 0;
  let startTime = 0;
  let timer = null;
  let me, watcher, talk, lives, timerFill;

  function setPhase(next) {
    phase = next;
    const now = Date.now();
    if (next === "safe") {
      phaseEnd = now + (cfg.hard ? rand(800, 1800) : rand(1200, 2600));
      talk.textContent = "📄 서류 보는 중…";
    } else if (next === "warn") {
      phaseEnd = now + (cfg.hard ? 350 : 450);
      talk.textContent = "흠…?";
    } else {
      phaseEnd = now + (cfg.hard ? rand(1100, 1900) : rand(1000, 1700));
      talk.textContent = "👀 !!";
    }
    watcher.className = "stairs-watcher " + next;
  }

  function drawLives() {
    let s = "";
    for (let i = 0; i < S.maxCaught; i++) {
      s += i < caught ? "💔" : "💗";
    }
    lives.textContent = s;
  }

  function loop() {
    const now = Date.now();
    if (now >= phaseEnd) {
      setPhase(phase === "safe" ? "warn" : phase === "warn" ? "look" : "safe");
    }
    if (holding) {
      if (phase === "look") {
        if (now - lastCatch > 800) {
          lastCatch = now;
          caught = caught + 1;
          holding = false;
          pos = Math.max(0, pos - 90);
          sfx("miss");
          drawLives();
          showMessage("👀 " + cfg.watcherName + ": …방금 누구예요?", false);
          if (caught >= S.maxCaught) {
            endMinigame(false, "(들켰다!)");
            return;
          }
        }
      } else {
        pos = pos + S.speed;
        me.classList.add("walk");
      }
    } else {
      me.classList.remove("walk");
    }
    me.style.left = pos + "px";
    if (pos >= TRACK) {
      endMinigame(true);
      return;
    }
    const remain = S.time * 1000 - (now - startTime);
    timerFill.style.width = Math.max(0, (remain / (S.time * 1000)) * 100) + "%";
    if (remain <= 0) {
      endMinigame(false, "(⏰ 점심시간 끝!)");
    }
  }

  return {
    start: function () {
      mgArea.innerHTML =
        '<div class="stairs-area">' +
        '<div class="stairs-watcher safe"><div class="stairs-talk"></div><img alt=""><b></b></div>' +
        '<div class="stairs-floor"></div>' +
        '<div class="stairs-door">🚪<small>비상구</small></div>' +
        '<div class="stairs-me">🏃</div>' +
        '<div class="stairs-lives"></div>' +
        "</div>";
      me = mgArea.querySelector(".stairs-me");
      watcher = mgArea.querySelector(".stairs-watcher");
      talk = mgArea.querySelector(".stairs-talk");
      lives = mgArea.querySelector(".stairs-lives");
      watcher.querySelector("img").src = FACES[cfg.watcher];
      watcher.querySelector("b").textContent = cfg.watcherName;
      timerFill = makeTimerBar();
      drawLives();
      startTime = Date.now();
      setPhase("safe");
      timer = setInterval(loop, 16);
      addHoldButton("🤫 살금살금 (꾹)", function () {
        holding = true;
      }, function () {
        holding = false;
      });
    },
    press: function () {
      holding = true;
    },
    release: function () {
      holding = false;
    },
    stop: function () {
      clearInterval(timer);
    }
  };
}


// ============================================================
// 13. 미니게임 ② 단톡방 수습
// ============================================================
function makeGroupchatGame() {
  const S = SETTINGS.groupchat;
  const cfg = mgLine.minigame;
  const STEPS = ["📌 메시지 꾹 누르기", "🗑️ 삭제", "✅ 모든 대화상대에게서 삭제", "🍗 '오늘 점심 뭐예요?' 보내기"];
  const FAKE = ["📷 사진 보내기", "😀 이모티콘", "🔇 알림 끄기", "↩️ 답장하기", "📢 공지로 등록"];
  let step = 0;
  let unread = S.start;
  let timer = null;
  let countBox, bubble, nextBox, btnBox, chatBox;

  function drawButtons() {
    btnBox.innerHTML = "";
    if (step >= STEPS.length) {
      return;
    }
    nextBox.textContent = "다음: " + STEPS[step];
    const options = shuffle([STEPS[step]].concat(shuffle(FAKE).slice(0, 3)));
    options.forEach(function (label) {
      const b = document.createElement("button");
      b.className = "gc-btn";
      b.textContent = label;
      b.addEventListener("click", function () {
        choose(label);
      });
      btnBox.appendChild(b);
    });
  }

  function setUnread(n) {
    unread = Math.max(0, n);
    countBox.textContent = unread;
    if (unread <= 0) {
      endMinigame(false, "(…다 읽었다.)");
    }
  }

  function choose(label) {
    if (!mgGame) {
      return;
    }
    if (label === STEPS[step]) {
      sfx("hit");
      step = step + 1;
      if (step === 3) {
        bubble.textContent = "삭제된 메시지입니다.";
        bubble.classList.add("deleted");
        countBox.textContent = "";
      }
      if (step >= STEPS.length) {
        const add = document.createElement("div");
        add.className = "gc-bubble";
        add.textContent = "오늘 점심 뭐예요?";
        chatBox.appendChild(add);
        endMinigame(true);
        return;
      }
      drawButtons();
    } else {
      sfx("miss");
      showMessage("✘ 아니 그거 말고!! (읽음 +" + S.penalty + ")", false);
      setUnread(unread - S.penalty);
    }
  }

  return {
    start: function () {
      mgArea.innerHTML =
        '<div class="gc-phone">' +
        '<div class="gc-head"></div>' +
        '<div class="gc-chat">' +
        '<div class="gc-other"><b>레지던트 2년차</b>오늘 회진 몇 시예요?</div>' +
        '<div class="gc-mine"><span class="gc-count"></span><div class="gc-bubble"></div></div>' +
        "</div></div>" +
        '<div class="gc-next"></div>' +
        '<div class="gc-buttons"></div>';
      mgArea.querySelector(".gc-head").textContent = "‹ " + cfg.room;
      countBox = mgArea.querySelector(".gc-count");
      bubble = mgArea.querySelector(".gc-mine .gc-bubble");
      bubble.textContent = cfg.message;
      chatBox = mgArea.querySelector(".gc-chat");
      nextBox = mgArea.querySelector(".gc-next");
      btnBox = mgArea.querySelector(".gc-buttons");
      setUnread(S.start);
      drawButtons();
      timer = setInterval(function () {
        if (step < 3) {
          setUnread(unread - 1);
        }
      }, S.tick);
    },
    stop: function () {
      clearInterval(timer);
    }
  };
}


// ============================================================
// 14. 미니게임 ③ 바나나우유 몰래 배달
// ============================================================
function makeBananaGame() {
  const S = SETTINGS.banana;
  const STICKERS = ["⭐", "🐰", "🍓", "🍪", "🌙", "🍌"];
  // 숨기 라운드 2번을 랜덤 위치에 (첫 라운드는 사물함)
  const plan = [];
  for (let i = 0; i < S.rounds; i++) {
    plan.push("locker");
  }
  const hideSlots = shuffle([1, 2, 3, 4, 5].filter(function (n) { return n < S.rounds; })).slice(0, 2);
  hideSlots.forEach(function (n) {
    plan[n] = "hide";
  });

  let round = 0;
  let misses = 0;
  let roundTimer = null;
  let barTimer = null;
  let roundStart = 0;
  let roundLimit = 0;
  let mode = "";
  let grid, status, progress, timerFill, hideBtn, passer;

  function drawProgress() {
    let s = "";
    for (let i = 0; i < S.rounds; i++) {
      s += i < round ? "🍌" : "▫️";
    }
    progress.textContent = s + "   실수 " + misses + "/" + S.miss;
  }

  function miss(text) {
    misses = misses + 1;
    sfx("miss");
    showMessage(text, false);
    if (misses > S.miss) {
      endMinigame(false, "(들켰다!)");
      return true;
    }
    return false;
  }

  function nextRound() {
    clearTimeout(roundTimer);
    if (!mgGame) {
      return;
    }
    drawProgress();
    if (round >= S.rounds) {
      endMinigame(true);
      return;
    }
    mode = plan[round];
    passer.classList.remove("show");
    grid.classList.remove("locked");
    if (mode === "locker") {
      status.textContent = "🍌 스티커 붙은 칸이 계수정 선생님 사물함!";
      const order = shuffle(STICKERS);
      grid.querySelectorAll(".locker").forEach(function (el, i) {
        el.dataset.sticker = order[i];
        el.querySelector("span").textContent = order[i];
        el.classList.remove("open");
      });
      roundLimit = S.lockerTime;
    } else {
      status.textContent = "👣 누가 온다!! 숨어!";
      passer.classList.add("show");
      grid.classList.add("locked");
      sfx("start");
      roundLimit = S.hideTime;
    }
    roundStart = Date.now();
    roundTimer = setTimeout(function () {
      if (!mgGame) {
        return;
      }
      if (mode === "locker") {
        if (!miss("⏰ 너무 오래 서 있었다…")) {
          round = round + 1;
          nextRound();
        }
      } else {
        if (!miss("👀 …거기 누구예요?")) {
          round = round + 1;
          nextRound();
        }
      }
    }, roundLimit);
  }

  function tapLocker(el) {
    if (!mgGame || mode === "") {
      return;
    }
    if (mode === "hide") {
      if (!miss("👀 지금 사물함 열면 안 돼!")) {
        round = round + 1;
        nextRound();
      }
      return;
    }
    if (el.dataset.sticker === "🍌") {
      el.classList.add("open");
      sfx("hit");
      showMessage("✔ 쏙! 들어갔다.", true);
      mode = "";
      round = round + 1;
      setTimeout(nextRound, 350);
    } else {
      const text = el.dataset.sticker === "🍪" ? "✘ 거긴 칸쵸 칸… 조교수님 사물함!" : "✘ 남의 사물함이다!";
      if (!miss(text)) {
        round = round + 1;
        nextRound();
      }
    }
  }

  function hide() {
    if (!mgGame || mode === "") {
      return;
    }
    if (mode === "hide") {
      sfx("hit");
      showMessage("🫣 휴, 안 들켰다.", true);
      mode = "";
      round = round + 1;
      passer.classList.add("leave");
      setTimeout(function () {
        passer.classList.remove("leave");
        nextRound();
      }, 400);
    } else {
      showMessage("…아무도 없는데?", false);
    }
  }

  return {
    start: function () {
      let html = '<div class="banana-top"><div class="banana-status"></div><div class="banana-progress"></div></div><div class="banana-area"><div class="locker-grid">';
      for (let i = 0; i < 6; i++) {
        html += '<button class="locker"><span></span></button>';
      }
      html += '</div><div class="passer">🚶</div></div>';
      mgArea.innerHTML = html;
      grid = mgArea.querySelector(".locker-grid");
      status = mgArea.querySelector(".banana-status");
      progress = mgArea.querySelector(".banana-progress");
      passer = mgArea.querySelector(".passer");
      grid.querySelectorAll(".locker").forEach(function (el) {
        el.addEventListener("click", function () {
          tapLocker(el);
        });
      });
      timerFill = makeTimerBar();
      barTimer = setInterval(function () {
        if (!roundLimit) {
          return;
        }
        const remain = roundLimit - (Date.now() - roundStart);
        timerFill.style.width = Math.max(0, (remain / roundLimit) * 100) + "%";
      }, 50);
      hideBtn = addTapButton("🫣 숨기!", hide);
      nextRound();
    },
    press: hide,
    stop: function () {
      clearTimeout(roundTimer);
      clearInterval(barTimer);
    }
  };
}


// ============================================================
// 15. 미니게임 ④ 장갑 끼워 드리기 (순서 기억)
// ============================================================
function makeGlovesGame() {
  const S = SETTINGS.gloves;
  const FINGERS = ["엄지", "검지", "중지", "약지", "새끼"];
  let round = 0;
  let seq = [];
  let input = 0;
  let showing = false;
  let timers = [];
  let buttons = [];
  let status, roundBox;

  function playSeq() {
    showing = true;
    input = 0;
    seq = [];
    for (let i = 0; i < S.lengths[round]; i++) {
      seq.push(Math.floor(Math.random() * FINGERS.length));
    }
    roundBox.textContent = "라운드 " + (round + 1) + "/" + S.lengths.length;
    status.textContent = "👀 잘 봐요…";
    seq.forEach(function (n, i) {
      timers.push(setTimeout(function () {
        buttons[n].classList.add("lit");
        sfx("tick");
      }, 500 + i * (S.showTime + 200)));
      timers.push(setTimeout(function () {
        buttons[n].classList.remove("lit");
      }, 500 + i * (S.showTime + 200) + S.showTime));
    });
    timers.push(setTimeout(function () {
      showing = false;
      status.textContent = "🧤 이제 똑같이! (" + seq.length + "개)";
    }, 500 + seq.length * (S.showTime + 200)));
  }

  function tap(n) {
    if (!mgGame || showing) {
      return;
    }
    const b = buttons[n];
    b.classList.add("lit");
    setTimeout(function () {
      b.classList.remove("lit");
    }, 180);
    if (n !== seq[input]) {
      endMinigame(false, "(손가락이 엉켰다!)");
      return;
    }
    sfx("hit");
    input = input + 1;
    status.textContent = "🧤 " + input + "/" + seq.length;
    if (input >= seq.length) {
      round = round + 1;
      if (round >= S.lengths.length) {
        endMinigame(true);
        return;
      }
      showMessage("✔ 한 손 완료!", true);
      timers.push(setTimeout(playSeq, 900));
    }
  }

  return {
    start: function () {
      mgArea.innerHTML = '<div class="glove-top"><span class="glove-round"></span><span class="glove-status"></span></div><div class="glove-hand"></div>';
      status = mgArea.querySelector(".glove-status");
      roundBox = mgArea.querySelector(".glove-round");
      const hand = mgArea.querySelector(".glove-hand");
      FINGERS.forEach(function (name, i) {
        const b = document.createElement("button");
        b.className = "finger f" + i;
        b.innerHTML = "<i></i><span></span>";
        b.querySelector("span").textContent = name;
        b.addEventListener("click", function () {
          tap(i);
        });
        hand.appendChild(b);
        buttons.push(b);
      });
      playSeq();
    },
    stop: function () {
      timers.forEach(clearTimeout);
    }
  };
}


// ============================================================
// 16. 미니게임 ⑤ 커피 취향 맞추기
// ============================================================
const COFFEE_QUIZ = [
  { hint: "오늘 당직이에요. 잠은 포기했어요.", options: ["☕ 원샷", "☕☕ 투샷", "😴 디카페인"], answer: 1 },
  { hint: "우유 넣으면 그건 커피가 아니죠.", options: ["🥛 우유 듬뿍", "🌾 귀리우유", "🚫 우유 없이"], answer: 2 },
  { hint: "단 거 안 좋아하는 줄 알죠? …오늘은 좀 달았으면.", options: ["🚫 시럽 없이", "🍯 바닐라 시럽 조금", "🍫 초코 시럽 왕창"], answer: 1 },
  { hint: "수술방 에어컨 너무 세요. 손 시려.", options: ["🧊 얼음 가득", "🧊 얼음 조금", "🔥 따뜻하게"], answer: 2 }
];

function makeCoffeeGame() {
  const S = SETTINGS.coffee;
  let q = 0;
  let wrong = 0;
  let timer = null;
  let qStart = 0;
  let locked = false;
  let cup, qBox, optBox, timerFill;

  function ask() {
    locked = false;
    const item = COFFEE_QUIZ[q];
    qBox.textContent = "Q" + (q + 1) + ". 조원진: \"" + item.hint + "\"";
    showSideWonjin("w_coffee", item.hint);
    optBox.innerHTML = "";
    item.options.forEach(function (label, i) {
      const b = document.createElement("button");
      b.className = "coffee-btn";
      b.textContent = label;
      b.addEventListener("click", function () {
        answer(i, label);
      });
      optBox.appendChild(b);
    });
    qStart = Date.now();
  }

  function answer(i, label) {
    if (!mgGame || locked) {
      return;
    }
    locked = true;
    const ok = i === COFFEE_QUIZ[q].answer;
    if (ok) {
      sfx("hit");
      showMessage("✔ 좋아요!", true);
      cup.textContent = cup.textContent + " " + label.split(" ")[0];
    } else {
      wrong = wrong + 1;
      sfx("miss");
      showMessage(i < 0 ? "⏰ 시간 초과!" : "✘ 음… 이건 아닌 듯?", false);
    }
    q = q + 1;
    setTimeout(function () {
      if (!mgGame) {
        return;
      }
      if (q >= COFFEE_QUIZ.length) {
        endMinigame(wrong === 0 ? true : wrong === 1 ? "normal" : false, "(틀린 개수 " + wrong + ")");
      } else {
        mgResult.textContent = "";
        ask();
      }
    }, 700);
  }

  return {
    start: function () {
      mgArea.innerHTML = '<div class="coffee-cup">☕ 내 컵:</div><div class="coffee-q"></div><div class="coffee-options"></div>';
      cup = mgArea.querySelector(".coffee-cup");
      qBox = mgArea.querySelector(".coffee-q");
      optBox = mgArea.querySelector(".coffee-options");
      timerFill = makeTimerBar();
      ask();
      timer = setInterval(function () {
        if (locked) {
          return;
        }
        const remain = S.time * 1000 - (Date.now() - qStart);
        timerFill.style.width = Math.max(0, (remain / (S.time * 1000)) * 100) + "%";
        if (remain <= 0) {
          answer(-1, "");
        }
      }, 50);
    },
    stop: function () {
      clearInterval(timer);
    }
  };
}


// ============================================================
// 17. 미니게임 ⑥ 당직실 몰래 담요 (숨소리 타이밍)
// ============================================================
function makeBlanketGame() {
  const S = SETTINGS.blanket;
  let steps = 0;
  let stirs = 0;
  let lastCycle = -1;
  let startTime = 0;
  let timer = null;
  let circle, label, blanket, stirBox, sleeper;

  function cycleInfo() {
    const time = Date.now() - startTime;
    const cycle = Math.floor(time / S.breath);
    const p = (time % S.breath) / S.breath;   // 0~0.5 들이쉬기, 0.5~1 내쉬기
    return { cycle: cycle, p: p, exhale: p >= 0.5 };
  }

  function draw() {
    const info = cycleInfo();
    const size = 70 + Math.sin(info.p * Math.PI) * 60;
    circle.style.width = size + "px";
    circle.style.height = size + "px";
    circle.classList.toggle("exhale", info.exhale);
    label.textContent = info.exhale ? "후우… (지금!)" : "스읍… (기다려)";
  }

  function press() {
    if (!mgGame) {
      return;
    }
    const info = cycleInfo();
    if (!info.exhale) {
      stirs = stirs + 1;
      sfx("miss");
      sleeper.textContent = "😳";
      setTimeout(function () {
        sleeper.textContent = "😴";
      }, 600);
      stirBox.textContent = "뒤척임 " + stirs + "/" + S.maxStir;
      showMessage("…으음? (뒤척)", false);
      if (stirs >= S.maxStir) {
        endMinigame(false, "(깨 버렸다!)");
      }
      return;
    }
    if (info.cycle === lastCycle) {
      showMessage("한 번 숨에 한 걸음만!", false);
      return;
    }
    lastCycle = info.cycle;
    steps = steps + 1;
    sfx("tick");
    showMessage("살금…", true);
    blanket.style.left = 20 + (steps / S.need) * 330 + "px";
    if (steps >= S.need) {
      endMinigame(true);
    }
  }

  return {
    start: function () {
      mgArea.innerHTML =
        '<div class="blanket-area">' +
        '<div class="breath-box"><div class="breath-circle"></div><div class="breath-label"></div></div>' +
        '<div class="blanket-track"><div class="blanket">🧣</div><div class="sleeper">😴</div></div>' +
        '<div class="stir-box">뒤척임 0/' + S.maxStir + "</div>" +
        "</div>";
      circle = mgArea.querySelector(".breath-circle");
      label = mgArea.querySelector(".breath-label");
      blanket = mgArea.querySelector(".blanket");
      sleeper = mgArea.querySelector(".sleeper");
      stirBox = mgArea.querySelector(".stir-box");
      startTime = Date.now();
      timer = setInterval(draw, 30);
      addTapButton("🤫 살금!", press);
    },
    press: press,
    stop: function () {
      clearInterval(timer);
    }
  };
}

const MINIGAMES = {
  stairs: makeStairsGame,
  groupchat: makeGroupchatGame,
  banana: makeBananaGame,
  gloves: makeGlovesGame,
  coffee: makeCoffeeGame,
  blanket: makeBlanketGame
};


// ============================================================
// 18. 가짜 AI 문자 (플레이어가 직접 타자로 답장)
// ============================================================
let chatState = null;
let chatMemory = { love: 0, rude: 0 };   // 문자 여러 번에 걸쳐 기억하는 것

function normalize(str) {
  return str.toLowerCase().replace(/\s+/g, "");
}

function hasKey(text, keys) {
  return keys.some(function (k) {
    return text.includes(normalize(k));
  });
}

// 같은 답장이 연달아 나오지 않게 골라요
function pickFresh(list) {
  const fresh = list.filter(function (x) {
    return !chatState.used.includes(JSON.stringify(x));
  });
  const choice = pick(fresh.length ? fresh : list);
  chatState.used.push(JSON.stringify(choice));
  return choice;
}

// 플레이어 문장 → { answers: [답장들], love, danger, ignore(읽씹), secret }
function asList(x) {
  return Array.isArray(x) ? x : [x];
}

function fakeAi(raw) {
  const bank = CHAT_BANK[currentRoute];
  const ctx = chatState.chat.context;
  const ctxBank = bank.contexts[ctx] || bank.contexts.night;
  const text = normalize(raw);
  let topicText = text;
  CONFUSING_WORDS.forEach(function (w) {
    topicText = topicText.split(w).join("·");
  });
  if (!text) {
    return { answers: [bank.empty] };
  }
  // 💗 사랑한다는 말은 무조건 반응 (같은 말 반복이어도)
  if (hasKey(text, LOVE_KEYS) && !hasKey(text, ["사랑니"])) {
    chatState.flirts = chatState.flirts + 1;
    chatMemory.love = chatMemory.love + 1;
    chatState.curt = 0;
    return {
      answers: asList(pickFresh(chatMemory.love >= 2 ? bank.loveAgain : bank.love)),
      love: chatState.flirts <= 2 ? 8 : 2,
      danger: ctx === "party" ? 15 : 0
    };
  }
  // "야" 하고 부르면
  if (/^야+([!?.~ㅡ]*)$/.test(text) || /^야[,!?.~ ]/.test(raw.trim())) {
    return { answers: asList(pickFresh(bank.ya)), love: 0 };
  }
  // 띠꺼운 단답 (ㅇㅇ, ㅇㅋ 같은 자음만, 또는 성의 없는 한마디) → 눈치 보거나 똑같이 띠껍게
  const bare = text.replace(/[.!~?…]+$/, "");
  const consonantOnly = /^[ㄱ-ㅎ]+$/.test(bare) && !/^[ㅋㅎ]+$/.test(bare);
  const askedNow = chatState.lastPartner && /[?？]$/.test(chatState.lastPartner);
  if (consonantOnly || (CURT_WORDS.includes(bare) && !(askedNow && YES_WORDS.includes(bare)))) {
    chatState.curt = (chatState.curt || 0) + 1;
    if (chatState.curt >= 3) {
      return { answers: asList(pickFresh(bank.curtHurt)), love: -5 };
    }
    const pool = Math.random() < 0.55 ? bank.curtWorry : bank.curtMirror;
    return { answers: asList(pickFresh(pool)), love: -2 };
  }
  chatState.curt = 0;
  if (text === chatState.last) {
    return { answers: [pickFresh(bank.repeat)], love: -2 };
  }
  if (hasKey(text, RUDE_WORDS)) {
    chatMemory.rude = chatMemory.rude + 1;
    return { answers: [chatMemory.rude >= 2 ? bank.rudeAgain : bank.rude], love: -10, ignore: true };
  }
  for (const s of bank.secrets) {
    if (hasKey(text, s.keys)) {
      if (secretsFound.includes(s.id)) {
        return { answers: [pickFresh(bank.secretAgain)] };
      }
      return { answers: s.answer, love: 10, secret: s.id, label: s.keys[0] };
    }
  }
  // "까먹었어요" → 밥 먹은 걸로 착각하지 않게 먼저 처리
  if (hasKey(text, FORGOT_KEYS)) {
    const askedMemory = chatState.lastPartner && /기억|뭐였|뭐 였|며칠|뭐 물어/.test(chatState.lastPartner);
    return { answers: asList(pickFresh(askedMemory ? bank.noRemember : bank.forgot)), love: -1 };
  }
  // 상대가 물어본 말에 짧게 대답하면 (네 / 아니요)
  const asked = chatState.lastPartner && /[?？]$/.test(chatState.lastPartner);
  if (asked && text.length <= 8) {
    if (hasKey(text, NO_WORDS)) {
      const remember = chatState.lastPartner.includes("기억") || hasKey(text, ["몰라", "모르", "기억안", "기억 안", "글쎄"]);
      return { answers: asList(pickFresh(remember ? bank.noRemember : bank.no)), love: -1 };
    }
    if (hasKey(text, YES_WORDS)) {
      return { answers: asList(pickFresh(bank.yes)), love: 3 };
    }
  }
  if (playerName && text.includes(normalize(playerName)) && text.length <= playerName.length + 3) {
    return { answers: asList(pickFresh(bank.myName)), love: 1 };
  }
  if (/^[0-9.,~!?]+$/.test(text)) {
    return { answers: [pickFresh(bank.number)] };
  }
  if (hasKey(text, BREAKUP_KEYS)) {
    return { answers: asList(pickFresh(bank.breakup)), love: -10 };
  }
  for (const sp of ctxBank.special) {
    if (hasKey(topicText, sp.keys)) {
      return { answers: asList(pickFresh(sp.answer)), love: sp.love !== undefined ? sp.love : 2, danger: sp.danger || 0 };
    }
  }
  if (hasKey(text, bank.watcher.keys)) {
    return { answers: [pickFresh(bank.watcher.answer)], love: -3, danger: ctx === "party" ? 5 : 0 };
  }
  const topic = bank.topics.find(function (d) {
    return hasKey(topicText, d.keys);
  });
  const strongFlirt = hasKey(text, FLIRT_KEYS);
  if (strongFlirt || (!topic && hasKey(text, FLIRT_SOFT))) {
    chatState.flirts = chatState.flirts + 1;
    return {
      answers: asList(pickFresh(ctxBank.flirt)),
      love: chatState.flirts <= 2 ? 6 : 0,
      danger: ctx === "party" ? 10 : 0
    };
  }
  if (hasKey(text, PRAISE_KEYS)) {
    return { answers: asList(pickFresh(bank.praise)), love: 4 };
  }
  if (topic) {
    return { answers: asList(pickFresh(topic.answer)), love: topic.love !== undefined ? topic.love : 2 };
  }
  if (SHORT_WORDS.includes(text.replace(/[.!~?]+$/, ""))) {
    return { answers: [pickFresh(bank.short)], love: -2 };
  }
  if (/^[ㅋㅎㄱ]+$/.test(text)) {
    return { answers: [pickFresh(bank.laugh)] };
  }
  if (!/[가-힣ㄱ-ㅎㅏ-ㅣa-z0-9]/.test(text)) {
    return { answers: [pickFresh(bank.emoji)] };
  }
  if (/^[a-z0-9!?.,']+$/.test(text)) {
    return { answers: [pickFresh(bank.english)] };
  }
  if (raw.length >= 28) {
    return { answers: [pickFresh(bank.long)], love: 3 };
  }
  if (text.endsWith("?")) {
    return { answers: asList(pickFresh(bank.question)) };
  }
  // 아무 단어도 안 걸리면: 그 문자 상황 전용 기본 답장 반, 공통 기본 답장 반
  const pool = Math.random() < 0.5 ? ctxBank.fallback : bank.fallback;
  return { answers: asList(pickFresh(pool)) };
}

function openChat(line) {
  busy = true;
  phoneMode = "sms";
  const chat = line.chat;
  chatState = { chat: chat, left: chat.turns, last: "", used: [], flirts: 0, love: 0, danger: 0, waiting: true };
  dialogueBox.classList.add("hidden");
  phoneScene.classList.add("sms");
  setPhoneHeader(chat.from, fill(chat.messages[0]));
  phoneChat.innerHTML = "";
  phoneReplies.innerHTML = "";
  phoneNoti.classList.remove("show");
  phoneScene.classList.remove("hidden");

  let time = 600;
  phoneTimers.push(setTimeout(function () {
    phoneNoti.classList.add("show");
    ding();
  }, time));
  if (chat.photo) {
    const ph = findPhoto(chat.photo);
    time = time + 900;
    phoneTimers.push(setTimeout(function () {
      phoneNoti.classList.remove("show");
      addBubble("dots", "• • •");
    }, time));
    time = time + 1000;
    phoneTimers.push(setTimeout(function () {
      addBubble("photo", '<img src="' + ph.src + '" alt="">');
      ding();
      savePhoto(chat.photo);
      const img = phoneChat.querySelector(".bubble.photo:last-child img");
      if (img) {
        img.addEventListener("load", function () {
          phoneChat.scrollTop = phoneChat.scrollHeight;
        });
      }
    }, time));
    time = time + 600;
    phoneTimers.push(setTimeout(function () {
      addTextBubble("", fill(chat.photoText || ""));
      ding();
    }, time + 900));
    time = time + 900;
  }
  chat.messages.forEach(function (msg) {
    time = time + 900;
    phoneTimers.push(setTimeout(function () {
      phoneNoti.classList.remove("show");
      addBubble("dots", "• • •");
    }, time));
    time = time + 900;
    phoneTimers.push(setTimeout(function () {
      addTextBubble("", fill(msg));
      ding();
    }, time));
  });
  phoneTimers.push(setTimeout(showChatInput, time + 500));
}

function addTextBubble(className, text) {
  removeDots();
  const bubble = document.createElement("div");
  bubble.className = "bubble " + className;
  bubble.textContent = text;
  phoneChat.appendChild(bubble);
  phoneChat.scrollTop = phoneChat.scrollHeight;
  if (chatState && className === "") {
    chatState.lastPartner = text;
  }
  return bubble;
}

function showChatInput() {
  chatState.waiting = false;
  phoneReplies.innerHTML =
    '<div class="chat-left"></div>' +
    '<div class="chat-row"><input id="chat-input" type="text" maxlength="40" autocomplete="off" placeholder="답장을 입력하세요"><button id="chat-send">전송</button></div>';
  phoneReplies.querySelector(".chat-left").textContent = "💬 남은 답장 " + chatState.left + " · 아무 말이나 쳐 보세요!";
  const input = $("chat-input");
  $("chat-send").addEventListener("click", sendChat);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      sendChat();
    }
  });
  sfx("sparkle");
  phoneChat.scrollTop = phoneChat.scrollHeight;
  input.focus();
}

function sendChat() {
  if (!chatState || chatState.waiting) {
    return;
  }
  const input = $("chat-input");
  const raw = input.value.trim();
  if (!raw) {
    input.focus();
    return;
  }
  chatState.waiting = true;
  sfx("select");
  phoneReplies.innerHTML = "";
  addTextBubble("me", raw);

  const result = fakeAi(raw);
  chatState.last = normalize(raw);
  chatState.left = chatState.left - 1;
  chatState.love = chatState.love + (result.love || 0);
  chatState.danger = chatState.danger + (result.danger || 0);
  if (result.secret) {
    secretsFound.push(result.secret);
  }

  let time = 700;
  if (result.ignore) {
    phoneTimers.push(setTimeout(function () {
      addTextBubble("system", "(읽음)");
    }, time));
    time = time + 1600;
  }
  result.answers.forEach(function (ans) {
    phoneTimers.push(setTimeout(function () {
      addBubble("dots", "• • •");
    }, time));
    time = time + 1000 + Math.min(1200, ans.length * 30);
    phoneTimers.push(setTimeout(function () {
      addTextBubble("", fill(ans));
      ding();
    }, time));
    time = time + 300;
  });
  if (result.secret) {
    phoneTimers.push(setTimeout(function () {
      sfx("mystery");
      showToast("🥚 숨은 단어 발견!", "'" + result.label + "' — " + secretsFound.length + "/" + SECRET_TOTAL + (secretsFound.length === SECRET_NEED ? " · 히든 엔딩 조건 달성!" : ""));
    }, time));
  }
  if (result.danger) {
    phoneTimers.push(setTimeout(function () {
      showToast("👀 들킬 위험!", chatState.chat.context === "party" ? "회식 자리에서 웃음이 새어 나왔다…" : "누가 휴대폰 화면을 본 것 같다…");
    }, time));
  }
  time = time + 600;
  phoneTimers.push(setTimeout(function () {
    if (chatState.left > 0) {
      showChatInput();
    } else {
      closeChat();
    }
  }, time));
}

function closeChat() {
  const chat = chatState.chat;
  phoneTimers.push(setTimeout(function () {
    addBubble("dots", "• • •");
  }, 300));
  phoneTimers.push(setTimeout(function () {
    addTextBubble("", fill(chat.closing));
    ding();
  }, 1400));
  phoneTimers.push(setTimeout(function () {
    phoneTimers.forEach(clearTimeout);
    phoneTimers = [];
    phoneScene.classList.add("hidden");
    phoneScene.classList.remove("sms");
    phoneMode = "auto";
    dialogueBox.classList.remove("hidden");
    busy = false;
    const result = { love: chatState.love, danger: chatState.danger, reply: [] };
    chatState = null;
    applyResult(result);
  }, 3200));
}


// ============================================================
// 14. 시작 / 엔딩
// ============================================================
function startGame(route) {
  playerName = nameInput.value.trim();
  if (playerName === "") {
    nameInput.placeholder = t("이름을 입력해 주세요!");
    nameInput.focus();
    return;
  }
  currentRoute = route;
  story = stories[route].slice();
  index = 0;
  love = 0;
  danger = 0;
  secretsFound = [];
  chatMemory = { love: 0, rude: 0 };
  endingChosen = null;
  flags = {};
  updateDangerHud();
  $("danger-hud").classList.remove("hidden");
  // 본편 HAPPY END 기록이 있으면 보너스 대사 + 호감도 +5
  if (mainHappySeen(route)) {
    story.splice(1, 0, { name: "", text: "(💗 본편 HAPPY END 기록 확인! 오늘따라 더 설렌다. 호감도 +5)", bonus: 5 });
  }
  busy = false;
  state = "play";
  nameScreen.classList.add("hidden");
  dialogueBox.classList.remove("hidden");
  showLine();
}

function pickEnding() {
  const list = endings[currentRoute];
  for (const e of list) {
    if (e.cond === "secret" && secretsFound.length >= SECRET_NEED) {
      return e;
    }
    if (e.cond === "rumor" && danger >= RUMOR_DANGER) {
      return e;
    }
    if (e.cond === "public" && love >= HAPPY_LOVE && danger >= PUBLIC_DANGER) {
      return e;
    }
    if (e.cond === "hide" && love >= HAPPY_LOVE) {
      return e;
    }
    if (e.min !== undefined && love >= e.min) {
      return e;
    }
  }
  return list[list.length - 1];
}

function showEnding() {
  // 엔딩을 고르고, 엔딩 전에 나올 대사(lines)가 있으면 먼저 보여 줘요
  if (!endingChosen) {
    endingChosen = pickEnding();
    if (endingChosen.lines && endingChosen.lines.length > 0) {
      story.push(...endingChosen.lines);
      goNext();
      return;
    }
  }
  state = "ending";
  const ending = endingChosen;
  saveEnding(ending.id);
  endingTitle.textContent = t(ending.title);
  endingScore.textContent = "💗 호감도 " + love + "점 · 🤫 들킬 위험 " + danger + "% · 🥚 숨은 단어 " + secretsFound.length + "/" + SECRET_TOTAL;
  endingText.textContent = fill(ending.text);
  dialogueBox.classList.add("hidden");
  character.classList.add("hidden");
  $("danger-hud").classList.add("hidden");

  if (!ending.phone && !ending.video) {
    sfx(ending.cond === "secret" ? "mystery" : ending.min !== undefined && ending.min < 0 ? "lose" : "win");
  }
  if (ending.phone) {
    playPhoneScene(ending.phone, function () {
      endingScreen.classList.remove("hidden");
    });
  } else {
    endingScreen.classList.remove("hidden");
  }
}


// ============================================================
// 14-2. 해피 엔딩 문자 장면 (영상처럼 자동 재생, 클릭하면 건너뛰기)
// ============================================================
// 해피 엔딩 문자 순서 (사진·문자 내용은 각 엔딩의 phone 칸에서 정해요)
function buildPhoneScript(steps) {
  const script = [{ wait: 900, action: "noti" }];
  steps.forEach(function (step) {
    script.push({ wait: 1500, action: "dots" });
    script.push(Object.assign({ wait: 1200 }, step));
  });
  script.push({ wait: 900, action: "hearts" });
  script.push({ wait: 2200, action: "end" });
  return script;
}

const phoneScene = $("phone-scene");
const phoneChat = $("phone-chat");
const phoneNoti = $("phone-noti");
const phoneName = $("phone-name");
const phoneReplies = $("phone-replies");
let phoneTimers = [];
let phoneDone = null;
let phoneMode = "auto";   // auto(엔딩 영상처럼) / sms(답장 고르기)

function setPhoneHeader(name, notice) {
  phoneName.textContent = "‹ " + name;
  phoneNoti.innerHTML = "<b>💬 " + name + "</b><span></span>";
  phoneNoti.querySelector("span").textContent = t(notice);
}

function ding() {
  if (!soundOn) {
    return;
  }
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [880, 1320].forEach(function (freq, i) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + i * 0.12 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.12 + 0.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.4);
    });
  } catch (e) {
    // 소리가 안 나는 환경이면 넘어가요
  }
}

function removeDots() {
  const dots = phoneChat.querySelector(".dots");
  if (dots) {
    dots.remove();
  }
}

function addBubble(className, html) {
  removeDots();
  const bubble = document.createElement("div");
  bubble.className = "bubble " + className;
  bubble.innerHTML = html;
  phoneChat.appendChild(bubble);
  phoneChat.scrollTop = phoneChat.scrollHeight;
}

function heartBurst() {
  for (let i = 0; i < 14; i++) {
    const heart = document.createElement("div");
    heart.className = "burst";
    heart.textContent = "♥";
    heart.style.left = "480px";
    heart.style.top = "270px";
    heart.style.setProperty("--dx", Math.cos((i / 14) * Math.PI * 2) * 300 + "px");
    heart.style.setProperty("--dy", Math.sin((i / 14) * Math.PI * 2) * 200 + "px");
    phoneScene.appendChild(heart);
  }
}

function runPhoneStep(step) {
  if (step.action === "noti") {
    phoneNoti.classList.add("show");
    ding();
  }
  if (step.action === "dots") {
    phoneNoti.classList.remove("show");
    addBubble("dots", "• • •");
  }
  if (step.action === "photo") {
    addBubble("photo", '<img src="' + step.src + '" alt="">');
    ding();
  }
  if (step.action === "text") {
    addBubble("", t(step.text));
    ding();
  }
  if (step.action === "hearts") {
    heartBurst();
  }
  if (step.action === "end") {
    finishPhoneScene();
  }
}

function playPhoneScene(config, onDone) {
  phoneMode = "auto";
  phoneScene.classList.remove("sms");
  phoneReplies.innerHTML = "";
  setPhoneHeader(config.name, config.notice || "새 메시지");
  phoneDone = onDone;
  phoneChat.innerHTML = "";
  phoneNoti.classList.remove("show");
  phoneScene.querySelectorAll(".burst").forEach(function (el) {
    el.remove();
  });
  phoneScene.classList.remove("hidden");

  let time = 0;
  for (const step of buildPhoneScript(config.steps)) {
    time = time + step.wait;
    phoneTimers.push(setTimeout(function () {
      runPhoneStep(step);
    }, time));
  }
}

function finishPhoneScene() {
  if (phoneScene.classList.contains("hidden") || phoneMode !== "auto") {
    return;
  }
  sfx("win");
  phoneTimers.forEach(clearTimeout);
  phoneTimers = [];
  phoneScene.classList.add("hidden");
  if (phoneDone) {
    const done = phoneDone;
    phoneDone = null;
    done();
  }
}

phoneScene.addEventListener("click", finishPhoneScene);

let toastTimer = null;
function showToast(name, text) {
  const toast = $("toast");
  toast.innerHTML = "<b></b><span></span>";
  toast.querySelector("b").textContent = "♥ " + name;
  toast.querySelector("span").textContent = fill(text);
  toast.classList.remove("hidden");
  toast.classList.remove("pop");
  void toast.offsetWidth;
  toast.classList.add("pop");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.add("hidden");
  }, 2800);
}

function flashScreen() {
  const flash = $("flash");
  flash.classList.remove("play");
  void flash.offsetWidth;
  flash.classList.add("play");
}


// 메뉴 버튼들 클릭 소리
document.querySelectorAll(".jelly, .text-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    sfx("click");
  });
});

function goTitle() {
  state = "title";
  endingScreen.classList.add("hidden");
  nameScreen.classList.add("hidden");
  dialogueBox.classList.add("hidden");
  character.classList.add("hidden");
  setBg(null);
  $("danger-hud").classList.add("hidden");
  showMainBadge();
  nameInput.value = "";
  nameInput.placeholder = t("이름 입력 (최대 6자)");
  titleScreen.classList.remove("hidden");
}


// ============================================================
// 15. 엔딩 도감 (이 브라우저에 기록) / 게임 방법
// ============================================================
function loadSeen() {
  try {
    return JSON.parse(localStorage.getItem("drx_secret_seen") || "[]");
  } catch (e) {
    return [];
  }
}

function saveEnding(id) {
  const seen = loadSeen();
  if (!seen.includes(id)) {
    seen.push(id);
  }
  try {
    localStorage.setItem("drx_secret_seen", JSON.stringify(seen));
  } catch (e) {
    // 저장이 안 되는 환경이면 그냥 넘어가요
  }
}

function openPopup(title, html) {
  popupTitle.textContent = title;
  popupBody.innerHTML = html;
  popup.classList.remove("hidden");
}

function openAlbum() {
  const seen = loadSeen();
  let html = "";
  [["sujeong", "♥ 계수정 루트"], ["wonjin", "♥ 조원진 루트"]].forEach(function (pair) {
    html += '<div class="album-col"><p>' + pair[1] + "</p><ul>";
    for (const e of endings[pair[0]]) {
      if (seen.includes(e.id)) {
        html += "<li>" + e.title + " <small>(" + e.range + ")</small></li>";
      } else {
        const hint = e.hint || e.range;
        html += '<li class="locked">??? <small>(' + hint + ")</small></li>";
      }
    }
    html += "</ul></div>";
  });
  const count = endings.sujeong.concat(endings.wonjin).filter(function (e) {
    return seen.includes(e.id);
  }).length;
  openPopup("💘 엔딩 도감 " + count + "/12", '<div class="album-cols">' + html + "</div>");
}

function openHowTo() {
  const items = [
    "💌 본편 HAPPY END 그 후! 병원에서 몰래 사귀는 이야기예요",
    "💗 호감도: 선택지·미니게임·문자로 올라가요 (150점이 목표!)",
    "🤫 들킬 위험: 티를 내면 올라가요. 왼쪽 위 게이지를 잘 보세요",
    "📱 문자: 답장을 직접 타자로 쳐요! 상대가 알아서 대답해 줘요",
    "🎉 회식 중 문자에서 너무 설레는 말을 하면… 들킬 위험 UP",
    "🥚 문자 속 힌트를 보고 '숨은 단어'를 쳐 보세요 (루트당 6개, 4개 이상 = 히든 엔딩)",
    "🚪 비상계단: 버튼을 꾹 누르면 전진, 감시자가 돌아보면 손 떼기!",
    "📱 단톡방: 위에 뜨는 순서대로 빠르게 버튼 누르기!",
    "🍌 바나나우유 / ☕ 커피 / 🧤 장갑 / 🛏️ 담요: 루트마다 전용 미니게임!",
    "💍 호감도 높고 적당히 티 나면 공개 연애, 완벽히 숨기면 비밀연애 END",
    "📸 몰래 찍거나 받은 사진은 '사진첩'에 모여요 (총 " + PHOTOS.length + "장)"
  ];
  openPopup("📖 게임 방법", "<ul>" + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>");
}

// 본편 LOVE DOCTOR 엔딩 기록 (같은 사이트에 올리면 연동돼요)
function mainHappySeen(route) {
  try {
    const seen = JSON.parse(localStorage.getItem("drx_seen") || "[]");
    return seen.includes(route + "_happy");
  } catch (e) {
    return false;
  }
}

function showMainBadge() {
  const list = [];
  if (mainHappySeen("sujeong")) {
    list.push("계수정");
  }
  if (mainHappySeen("wonjin")) {
    list.push("조원진");
  }
  const badge = $("main-badge");
  badge.textContent = list.length ? "💗 본편 HAPPY END 달성: " + list.join(" · ") : "";
  badge.classList.toggle("hidden", list.length === 0);
}

// ============================================================
// 15-2. 배경음악 + 클릭 효과음
// ============================================================
const bgm = $("bgm");
const btnSound = $("btn-sound");
let soundOn = true;
let audioCtx = null;
bgm.volume = 0.4;

function startBgm() {
  if (soundOn && bgm.paused) {
    bgm.play().catch(function () {
      // 브라우저가 막으면 다음 클릭 때 다시 시도
    });
  }
}

// 효과음: 소리 파일 없이 코드로 만든 소리들 (이름으로 불러 써요)
function tone(freq, when, dur, type, vol, slideTo) {
  const t = audioCtx.currentTime + when;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  }
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

const SFX = {
  click: function () { tone(880, 0, 0.07, "square", 0.08); },                       // 메뉴 버튼
  next: function () { tone(1200, 0, 0.05, "sine", 0.08); },                         // 대사 넘기기
  sparkle: function () { [1047, 1319, 1568, 2093].forEach(function (f, i) { tone(f, i * 0.05, 0.15, "sine", 0.12); }); }, // 선택지 등장
  select: function () { tone(660, 0, 0.15, "triangle", 0.3, 1320); },              // 선택지 고르기
  loveUp: function () { [784, 988, 1175].forEach(function (f, i) { tone(f, i * 0.08, 0.2, "triangle", 0.2); }); },     // 호감도 +
  loveDown: function () { tone(330, 0, 0.35, "sawtooth", 0.12, 165); },            // 호감도 -
  mystery: function () { tone(415, 0, 0.3, "sine", 0.18); tone(392, 0.25, 0.5, "sine", 0.18); },                        // 미스터리 +
  start: function () { tone(300, 0, 0.3, "triangle", 0.2, 900); },                 // 미니게임 시작
  hit: function () { tone(1568, 0, 0.12, "triangle", 0.2); tone(2093, 0.06, 0.18, "sine", 0.15); },                    // 미니게임 성공 1번
  miss: function () { tone(180, 0, 0.25, "square", 0.12, 120); },                  // 미니게임 실패 1번
  tick: function () { tone(1400, 0, 0.05, "square", 0.1); },                       // 봉합 점 클릭
  drop: function () { tone(900, 0, 0.5, "sine", 0.15, 200); },                     // 집게 내려가기
  win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.1, 0.3, "triangle", 0.22); }); },   // 성공 팡파레
  shutter: function () { tone(2400, 0, 0.04, "square", 0.15); tone(1200, 0.06, 0.08, "square", 0.12); },
  lose: function () { [392, 370, 349, 262].forEach(function (f, i) { tone(f, i * 0.18, 0.3, "sawtooth", 0.1); }); }    // 실패 효과음
};

function sfx(name) {
  if (!soundOn || !SFX[name]) {
    return;
  }
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    SFX[name]();
  } catch (e) {
    // 소리가 안 나는 환경이면 넘어가요
  }
}

btnSound.addEventListener("click", function () {
  soundOn = !soundOn;
  btnSound.classList.toggle("off", !soundOn);
  btnSound.textContent = soundOn ? "♪" : "✕";
  if (soundOn) {
    startBgm();
  } else {
    bgm.pause();
  }
});

// 화면을 처음 누르는 순간 배경음악 시작 (브라우저는 클릭 전에 소리를 못 틀어요)
document.addEventListener("pointerdown", startBgm);
document.addEventListener("keydown", startBgm);


// ============================================================
// 16. 버튼·키보드 연결
// ============================================================
$("btn-start").addEventListener("click", function () {
  titleScreen.classList.add("hidden");
  nameScreen.classList.remove("hidden");
  nameInput.focus();
});

$("btn-back").addEventListener("click", goTitle);
$("btn-sujeong").addEventListener("click", function () {
  startGame("sujeong");
});
$("btn-wonjin").addEventListener("click", function () {
  startGame("wonjin");
});
$("btn-howto").addEventListener("click", openHowTo);
$("btn-album").addEventListener("click", openAlbum);
$("btn-photos").addEventListener("click", openPhotoAlbum);
$("btn-photos2").addEventListener("click", openPhotoAlbum);
$("photo-scene").addEventListener("click", closePhoto);
$("btn-album2").addEventListener("click", openAlbum);
$("btn-restart").addEventListener("click", goTitle);
$("popup-close").addEventListener("click", function () {
  popup.classList.add("hidden");
});

dialogueBox.addEventListener("click", advance);
bg.addEventListener("click", advance);

document.addEventListener("keydown", function (e) {
  if (e.target.tagName === "INPUT") {
    if (e.key === "Enter" && e.target === nameInput && !e.isComposing) {
      startGame("sujeong");
    }
    return;
  }
  if (e.code === "Space" || e.key === "Enter") {
    e.preventDefault();
    if (mgGame) {
      if (mgGame.press && !e.repeat) {
        mgGame.press();
      }
      return;
    }
    if (!$("photo-scene").classList.contains("hidden")) {
      closePhoto();
      return;
    }
    if (busy) {
      return;
    }
    if (!popup.classList.contains("hidden")) {
      return;
    }
    advance();
  }
});


document.addEventListener("keyup", function (e) {
  if (e.code === "Space" && mgGame && mgGame.release) {
    mgGame.release();
  }
});

showMainBadge();
