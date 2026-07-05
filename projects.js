const projects = [
  {
    title: "천천히 도는 샌드위치",
    description: "클릭하면 통통 튀는 샌드위치 애니메이션.",
    href: "projects/01/index.html",
    preview: "assets/previews/01.png",
    tag: "animation",
    featured: true
  },
  {
    title: "Counter",
    description: "가볍게 숫자를 올려 보는 첫 번째 카운터.",
    href: "projects/02/index.html",
    preview: "assets/previews/02.png",
    tag: "mini app"
  },
  {
    title: "Snowy Night",
    description: "눈 내리는 밤의 분위기를 한 화면에 담은 페이지.",
    href: "projects/03/snow-night-page/index.html",
    preview: "assets/previews/03.png",
    tag: "scene"
  },
  {
    title: "Color Flow",
    description: "색이 흐르듯 바뀌는 작은 시각 실험.",
    href: "projects/04/color-flow/index.html",
    preview: "assets/previews/04.png",
    tag: "visual"
  },
  {
    title: "응원 문구",
    description: "버튼을 누르면 오늘의 작은 응원을 건네는 페이지.",
    href: "projects/05/wave-message/index.html",
    preview: "assets/previews/05.png",
    tag: "message"
  },
  {
    title: "오늘 점심 룰렛",
    description: "점심 메뉴 고민을 룰렛에게 맡기는 미니 도구.",
    href: "projects/06/lunch-picker/index.html",
    preview: "assets/previews/06.png",
    tag: "tool"
  },
  {
    title: "빵 굽는 타이머",
    description: "빵이 구워지는 감각으로 시간을 재는 타이머.",
    href: "projects/07/bread-timer/index.html",
    preview: "assets/previews/07.png",
    tag: "timer"
  },
  {
    title: "할 일 목록",
    description: "오늘 할 일을 적고 정리하는 단정한 목록.",
    href: "projects/08/할일페이지/index.html",
    preview: "assets/previews/08.png",
    tag: "todo"
  },
  {
    title: "리듬 타이머",
    description: "일정한 박자로 집중 시간을 굴리는 타이머.",
    href: "projects/09/rhythm-timer/index.html",
    preview: "assets/previews/09.png",
    tag: "timer"
  },
  {
    title: "카세트 메모장",
    description: "카세트테이프처럼 느리게 남기는 작은 메모장.",
    href: "projects/10/memo-app/index.html",
    preview: "assets/previews/10.png",
    tag: "memo",
    featured: true
  },
  {
    title: "오늘의 운세 카드",
    description: "하루를 가볍게 열어 보는 운세 카드.",
    href: "projects/11/오늘의 운세 카드/index.html",
    preview: "assets/previews/11.png",
    tag: "card"
  },
  {
    title: "이상한 우표 수집첩",
    description: "낯선 우표들을 넘겨 보는 작은 수집첩.",
    href: "projects/12/strange-postage-stamp/index.html",
    preview: "assets/previews/12.png",
    tag: "collection",
    featured: true
  },
  {
    title: "Paper Doll Desk",
    description: "책상 위 종이 인형을 만지는 듯한 장면.",
    href: "projects/13/paper-doll-fox/index.html",
    preview: "assets/previews/13.png",
    tag: "toy",
    featured: true
  },
  {
    title: "나만의 캐릭터 만들기",
    description: "작은 선택들을 조합해 캐릭터를 만드는 놀이.",
    href: "projects/14/character-maker/index.html",
    preview: "assets/previews/14.png",
    tag: "maker"
  },
  {
    title: "오늘의 기분 날씨",
    description: "기분을 날씨 카드처럼 꺼내 보는 화면.",
    href: "projects/15/mood-weather-card/index.html",
    preview: "assets/previews/15.png",
    tag: "mood"
  },
  {
    title: "화면 속 작은 생물",
    description: "브라우저 안에서 조용히 살아 움직이는 작은 친구.",
    href: "projects/16/screen-pet/index.html",
    preview: "assets/previews/16.png",
    tag: "pet"
  },
  {
    title: "작은 화분",
    description: "천천히 자라는 화분을 바라보는 미니 페이지.",
    href: "projects/17/plant-pot/index.html",
    preview: "assets/previews/17.png",
    tag: "garden"
  },
  {
    title: "강아지 산책",
    description: "산책길의 리듬을 담은 귀여운 웹 장면.",
    href: "projects/18/dog-walk-page/index.html",
    preview: "assets/previews/18.png",
    tag: "scene"
  },
  {
    title: "잠들기 전 호흡",
    description: "잠들기 전 호흡을 천천히 맞춰 주는 안내 화면.",
    href: "projects/19/sleep-breathing-guide/index.html",
    preview: "assets/previews/19.png",
    tag: "breathing"
  },
  {
    title: "둥실이",
    description: "화면 위를 가볍게 떠다니는 작은 캐릭터.",
    href: "projects/20/index.html",
    preview: "assets/previews/20.png",
    tag: "character"
  },
  {
    title: "오늘의 운세 카드 2",
    description: "운세 카드를 다시 다듬어 본 두 번째 버전.",
    href: "projects/21/오늘의_운세_카드/index.html",
    preview: "assets/previews/21.png",
    tag: "card"
  },
  {
    title: "오늘의 응원",
    description: "필요할 때마다 짧은 응원을 뽑아 보는 페이지.",
    href: "projects/22/daily-encouragements/index.html",
    preview: "assets/previews/22.png",
    tag: "message",
    featured: true
  },
  {
    title: "오늘 기분 기록",
    description: "오늘의 감정을 짧게 적어 남기는 기록장.",
    href: "projects/23/오늘기분기록/index.html",
    preview: "assets/previews/23.png",
    tag: "journal"
  },
  {
    title: "응원 페이지",
    description: "잠깐 들러 힘을 얻고 나가는 응원 화면.",
    href: "projects/25/cheer-page/index.html",
    preview: "assets/previews/25.png",
    tag: "message"
  },
  {
    title: "하나씩 카운터",
    description: "클릭할 때마다 숫자가 차분히 쌓이는 버튼.",
    href: "projects/26/counter-button-app/index.html",
    preview: "assets/previews/26-counter.png",
    tag: "mini app"
  },
  {
    title: "사다리 타기",
    description: "작은 선택을 가볍게 맡겨 보는 사다리 놀이.",
    href: "projects/26/counter-button-app/ladder.html",
    preview: "assets/previews/26-ladder.png",
    tag: "game"
  }
];
