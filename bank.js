/* STEP06 큰 그림 문항의 승인 전 연습 판본 */
const LIFE_BANK = [
  {
    "id": "BG-L1-01",
    "area": "말",
    "code": "L",
    "level": 1,
    "skill": "L2",
    "title": "식탁에서",
    "scene": "scene:3",
    "prompt": "차를 마실 때 무엇을 쓸까요?",
    "options": [
      {
        "art": [
          "컵"
        ],
        "text": "컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      },
      {
        "art": [
          "신발"
        ],
        "text": "신발",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\">"
      }
    ],
    "correct": 0,
    "feedback": "컵에 차를 담아 마셔요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"식탁에서\"><img class=\"hero\" data-scene=\"3\" alt=\"\" src=\"assets/scenes/scene-03.webp\"></div>"
  },
  {
    "id": "BG-L1-02",
    "area": "말",
    "code": "L",
    "level": 1,
    "skill": "L1",
    "title": "비 오는 날 외출",
    "scene": "scene:4",
    "prompt": "“우산을 가져오세요.” 무엇을 가져올까요?",
    "options": [
      {
        "art": [
          "모자"
        ],
        "text": "모자",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\">"
      },
      {
        "art": [
          "우산"
        ],
        "text": "우산",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\">"
      }
    ],
    "correct": 1,
    "feedback": "부탁에서 우산을 가져오라고 말했어요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"비 오는 날 외출\"><img class=\"hero\" data-scene=\"4\" alt=\"\" src=\"assets/scenes/scene-04.webp\"></div>"
  },
  {
    "id": "BG-L1-03",
    "area": "말",
    "code": "L",
    "level": 1,
    "skill": "L2",
    "title": "도서관에 왔어요",
    "scene": "scene:5",
    "prompt": "책을 읽을 때 글씨가 작으면 무엇을 쓸까요?",
    "options": [
      {
        "art": [
          "안경"
        ],
        "text": "안경",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\">"
      },
      {
        "art": [
          "장갑"
        ],
        "text": "장갑",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e4.png\">"
      }
    ],
    "correct": 0,
    "feedback": "글씨를 잘 보려고 안경을 써요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"도서관에 왔어요\"><img class=\"hero\" data-scene=\"5\" alt=\"\" src=\"assets/scenes/scene-05.webp\"></div>"
  },
  {
    "id": "BG-L2-01",
    "area": "말",
    "code": "L",
    "level": 2,
    "skill": "L1",
    "title": "시장 가게에서",
    "scene": "scene:8",
    "prompt": "“빵은 두고 우유만 주세요.” 무엇을 건넬까요?",
    "options": [
      {
        "art": [
          "빵"
        ],
        "text": "빵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\">"
      },
      {
        "art": [
          "사과"
        ],
        "text": "사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      },
      {
        "art": [
          "우유"
        ],
        "text": "우유",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      }
    ],
    "correct": 2,
    "feedback": "우유만 달라고 했어요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"시장 가게에서\"><img class=\"hero\" data-scene=\"8\" alt=\"\" src=\"assets/scenes/scene-08.webp\"></div>"
  },
  {
    "id": "BG-L2-02",
    "area": "말",
    "code": "L",
    "level": 2,
    "skill": "L4",
    "title": "책을 빌리고 싶어요",
    "scene": "scene:5",
    "prompt": "친구에게 책을 빌리려면 어떻게 말할까요?",
    "options": [
      {
        "art": [
          "연필"
        ],
        "text": "적어 주세요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/270e.png\">"
      },
      {
        "art": [
          "책"
        ],
        "text": "책을 빌려 주세요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "가방"
        ],
        "text": "가방을 주세요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\">"
      }
    ],
    "correct": 1,
    "feedback": "책을 빌려 달라고 말하면 무엇을 원하는지 알 수 있어요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"책을 빌리고 싶어요\"><img class=\"hero\" data-scene=\"5\" alt=\"\" src=\"assets/scenes/scene-05.webp\"></div>"
  },
  {
    "id": "BG-L2-03",
    "area": "말",
    "code": "L",
    "level": 2,
    "skill": "L4",
    "title": "전화로 안부를 전해요",
    "scene": "scene:9",
    "prompt": "친구가 오늘 식사를 했는지 알고 싶어요. 무엇이라고 물을까요?",
    "options": [
      {
        "art": [
          "숟가락"
        ],
        "text": "식사하셨어요?",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f944.png\">"
      },
      {
        "art": [
          "달력"
        ],
        "text": "내일 만날까요?",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4c5.png\">"
      },
      {
        "art": [
          "모자"
        ],
        "text": "어디 가세요?",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\">"
      }
    ],
    "correct": 0,
    "feedback": "“식사하셨어요?”라고 물으면 원하는 이야기를 들을 수 있어요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"전화로 안부를 전해요\"><img class=\"hero\" data-scene=\"9\" alt=\"\" src=\"assets/scenes/scene-09.webp\"></div>"
  },
  {
    "id": "BG-L3-01",
    "area": "말",
    "code": "L",
    "level": 3,
    "skill": "L5",
    "title": "가게에서 봉투를 골라요",
    "scene": "label:봉투 두 가지;작은 봉투,큰 봉투",
    "prompt": "“봉투 하나 주세요.”라고 했어요. 크기를 확인하려면 무엇을 물을까요?",
    "options": [
      {
        "art": [
          "달력"
        ],
        "text": "언제 쓰세요?",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4c5.png\">"
      },
      {
        "art": [
          "봉투"
        ],
        "text": "어떤 크기로 드릴까요?",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2709.png\">"
      },
      {
        "art": [
          "집"
        ],
        "text": "어디에 사세요?",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\">"
      }
    ],
    "correct": 1,
    "feedback": "어떤 크기인지 물어보면 알맞은 봉투를 드릴 수 있어요.",
    "version": 1,
    "visual": "<div class=\"board\"><p class=\"caption\">봉투 두 가지</p><div class=\"tiles\"><div class=\"tile\"><img class=\"icon little-envelope\" src=\"assets/icons/2709.png\" alt=\"\"><span>작은 봉투</span></div><div class=\"tile\"><img class=\"icon\" src=\"assets/icons/2709.png\" alt=\"\"><span>큰 봉투</span></div></div></div>"
  },
  {
    "id": "BG-L3-02",
    "area": "말",
    "code": "L",
    "level": 3,
    "skill": "L1",
    "title": "부엌에 있는 물건",
    "scene": "scene:6",
    "prompt": "“숟가락과 컵을 가져오되, 칫솔은 두세요.” 두 가지를 고르세요.",
    "options": [
      {
        "art": [
          "칫솔",
          "컵"
        ],
        "text": "칫솔과 컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1faa5.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      },
      {
        "art": [
          "숟가락",
          "칫솔"
        ],
        "text": "숟가락과 칫솔",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f944.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1faa5.png\">"
      },
      {
        "art": [
          "숟가락",
          "컵"
        ],
        "text": "숟가락과 컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f944.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      }
    ],
    "correct": 2,
    "feedback": "숟가락과 컵은 가져오고 칫솔은 그대로 두어요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"부엌에 있는 물건\"><img class=\"hero\" data-scene=\"6\" alt=\"\" src=\"assets/scenes/scene-06.webp\"></div>"
  },
  {
    "id": "BG-L3-03",
    "area": "말",
    "code": "L",
    "level": 3,
    "skill": "L4",
    "title": "친구와 다시 약속해요",
    "scene": "scene:9",
    "prompt": "오늘 만나기 어려워요. 내일 공원에서 만나자고 전하려면?",
    "options": [
      {
        "art": [
          "공원"
        ],
        "text": "내일 공원에서 만나요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\">"
      },
      {
        "art": [
          "집"
        ],
        "text": "내일 집에서 만나요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\">"
      },
      {
        "art": [
          "달력"
        ],
        "text": "오늘 공원에서 만나요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4c5.png\">"
      }
    ],
    "correct": 0,
    "feedback": "바뀐 날짜와 장소를 함께 말해요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"친구와 다시 약속해요\"><img class=\"hero\" data-scene=\"9\" alt=\"\" src=\"assets/scenes/scene-09.webp\"></div>"
  },
  {
    "id": "BG-S1-01",
    "area": "자리",
    "code": "S",
    "level": 1,
    "skill": "S1",
    "title": "위쪽 칸을 보세요",
    "scene": "shelf:책,가방,모자",
    "prompt": "가방 바로 위에 무엇이 있나요?",
    "options": [
      {
        "art": [
          "모자"
        ],
        "text": "모자",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\">"
      },
      {
        "art": [
          "책"
        ],
        "text": "책",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      }
    ],
    "correct": 1,
    "feedback": "가방 위에는 책이 있어요.",
    "version": 1,
    "visual": "<div class=\"board shelf\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\"><span>가방</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><span>모자</span></div></div></div>"
  },
  {
    "id": "BG-S1-02",
    "area": "자리",
    "code": "S",
    "level": 1,
    "skill": "S1",
    "title": "오른쪽 물건",
    "scene": "row:컵,주전자,사과",
    "prompt": "주전자 오른쪽에 무엇이 있나요?",
    "options": [
      {
        "art": [
          "사과"
        ],
        "text": "사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      },
      {
        "art": [
          "컵"
        ],
        "text": "컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      }
    ],
    "correct": 0,
    "feedback": "주전자 오른쪽에는 사과가 있어요.",
    "version": 1,
    "visual": "<div class=\"board row\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div><div class=\"tile\"><img class=\"icon\" src=\"assets/icons/1f375.png\" alt=\"\"><span>주전자</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div></div></div>"
  },
  {
    "id": "BG-S1-03",
    "area": "자리",
    "code": "S",
    "level": 1,
    "skill": "S2",
    "title": "두 물건 사이",
    "scene": "row:열쇠,안경,책",
    "prompt": "열쇠와 책 사이에 있는 것은 무엇인가요?",
    "options": [
      {
        "art": [
          "컵"
        ],
        "text": "컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      },
      {
        "art": [
          "안경"
        ],
        "text": "안경",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\">"
      }
    ],
    "correct": 1,
    "feedback": "안경이 열쇠와 책 사이에 있어요.",
    "version": 1,
    "visual": "<div class=\"board row\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\"><span>열쇠</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\"><span>안경</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div></div></div>"
  },
  {
    "id": "BG-S2-01",
    "area": "자리",
    "code": "S",
    "level": 2,
    "skill": "S2",
    "title": "가운데 자리를 찾아요",
    "scene": "row:빵,우유,사과,배,당근",
    "prompt": "우유와 배 사이에 있는 것은 무엇인가요?",
    "options": [
      {
        "art": [
          "빵"
        ],
        "text": "빵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\">"
      },
      {
        "art": [
          "당근"
        ],
        "text": "당근",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f955.png\">"
      },
      {
        "art": [
          "사과"
        ],
        "text": "사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      }
    ],
    "correct": 2,
    "feedback": "우유와 배 사이에 사과가 있어요.",
    "version": 1,
    "visual": "<div class=\"board row\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><span>빵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f350.png\"><span>배</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f955.png\"><span>당근</span></div></div></div>"
  },
  {
    "id": "BG-S2-02",
    "area": "자리",
    "code": "S",
    "level": 2,
    "skill": "S1",
    "title": "선반 두 줄",
    "scene": "grid:가방,책,모자;신발,우산,열쇠",
    "prompt": "책 바로 아래 칸에 무엇이 있나요?",
    "options": [
      {
        "art": [
          "우산"
        ],
        "text": "우산",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\">"
      },
      {
        "art": [
          "열쇠"
        ],
        "text": "열쇠",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\">"
      },
      {
        "art": [
          "신발"
        ],
        "text": "신발",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\">"
      }
    ],
    "correct": 0,
    "feedback": "책 아래 줄의 가운데에는 우산이 있어요.",
    "version": 1,
    "visual": "<div class=\"board grid\"><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\"><span>가방</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><span>모자</span></div></div></div><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\"><span>신발</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\"><span>우산</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\"><span>열쇠</span></div></div></div></div>"
  },
  {
    "id": "BG-S2-03",
    "area": "자리",
    "code": "S",
    "level": 2,
    "skill": "S3",
    "title": "오른쪽으로 한 칸",
    "scene": "step:컵,공원,정류장,집;1",
    "prompt": "공원에서 오른쪽으로 한 칸 가면 어디인가요?",
    "options": [
      {
        "art": [
          "집"
        ],
        "text": "집",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\">"
      },
      {
        "art": [
          "정류장"
        ],
        "text": "정류장",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f68f.png\">"
      },
      {
        "art": [
          "공원"
        ],
        "text": "공원",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\">"
      }
    ],
    "correct": 1,
    "feedback": "공원에서 오른쪽의 다음 칸은 정류장이에요.",
    "version": 1,
    "visual": "<div class=\"board\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div><div class=\"tile reference\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\"><span>공원</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f68f.png\"><span>정류장</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\"><span>집</span></div></div></div>"
  },
  {
    "id": "BG-S3-01",
    "area": "자리",
    "code": "S",
    "level": 3,
    "skill": "S3",
    "title": "옆 칸에서 아래 칸으로",
    "scene": "grid:책,컵,모자;안경,열쇠,가방",
    "prompt": "책에서 오른쪽으로 한 칸, 아래로 한 칸 가면 무엇이 있나요?",
    "options": [
      {
        "art": [
          "모자"
        ],
        "text": "모자",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\">"
      },
      {
        "art": [
          "열쇠"
        ],
        "text": "열쇠",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\">"
      },
      {
        "art": [
          "안경"
        ],
        "text": "안경",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\">"
      }
    ],
    "correct": 1,
    "feedback": "책에서 오른쪽은 컵, 컵 아래는 열쇠예요.",
    "version": 1,
    "visual": "<div class=\"board grid\"><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><span>모자</span></div></div></div><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\"><span>안경</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\"><span>열쇠</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\"><span>가방</span></div></div></div></div>"
  },
  {
    "id": "BG-S3-02",
    "area": "자리",
    "code": "S",
    "level": 3,
    "skill": "S4",
    "title": "동네 길 이어 보기",
    "scene": "route:집,공원,도서관,정류장",
    "prompt": "집에서 출발해 공원을 지나 도서관으로 가는 길은 어느 쪽인가요?",
    "options": [
      {
        "art": [
          "집",
          "도서관",
          "공원"
        ],
        "text": "집 → 도서관 → 공원",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\">"
      },
      {
        "art": [
          "집",
          "공원",
          "도서관"
        ],
        "text": "집 → 공원 → 도서관",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "집",
          "정류장",
          "공원"
        ],
        "text": "집 → 정류장 → 공원",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f68f.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\">"
      }
    ],
    "correct": 1,
    "feedback": "집에서 공원에 들른 뒤 도서관으로 가요.",
    "version": 1,
    "visual": "<div class=\"board route\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\"><span>집</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\"><span>공원</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>도서관</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f68f.png\"><span>정류장</span></div></div></div>"
  },
  {
    "id": "BG-S3-03",
    "area": "자리",
    "code": "S",
    "level": 3,
    "skill": "S4",
    "title": "끊긴 길을 이어요",
    "scene": "path:집,정류장",
    "prompt": "집과 정류장을 이으려면 빈칸에 어떤 길이 들어갈까요?",
    "options": [
      {
        "art": [
          "길꺾임1"
        ],
        "text": "위로 꺾인 길",
        "visual": "<span class=\"drawn bend-up\" aria-hidden=\"true\"></span>"
      },
      {
        "art": [
          "길꺾임2"
        ],
        "text": "아래로 꺾인 길",
        "visual": "<span class=\"drawn bend-down\" aria-hidden=\"true\"></span>"
      },
      {
        "art": [
          "길직선"
        ],
        "text": "곧은 길",
        "visual": "<span class=\"drawn line\" aria-hidden=\"true\"></span>"
      }
    ],
    "correct": 2,
    "feedback": "곧은 길을 놓으면 왼쪽 끝과 오른쪽 끝이 모두 이어져요.",
    "version": 1,
    "visual": "<div class=\"board path\"><div><img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\"><span>집</span></div><i></i><b>빈칸</b><i></i><div><img class=\"icon\" alt=\"\" src=\"assets/icons/1f68f.png\"><span>정류장</span></div></div>"
  },
  {
    "id": "BG-O1-01",
    "area": "오늘",
    "code": "O",
    "level": 1,
    "skill": "O1",
    "title": "아침 운동 안내",
    "scene": "label:오전 9시;시계,운동화",
    "prompt": "안내판의 운동은 오전인가요, 오후인가요?",
    "options": [
      {
        "art": [
          "해"
        ],
        "text": "오전",
        "visual": "<img class=\"icon\" src=\"assets/scenes/sun.webp\" alt=\"\">"
      },
      {
        "art": [
          "달"
        ],
        "text": "오후",
        "visual": "<img class=\"icon\" src=\"assets/scenes/moon.webp\" alt=\"\">"
      }
    ],
    "correct": 0,
    "feedback": "안내판에 오전 9시라고 적혀 있어요.",
    "version": 1,
    "visual": "<div class=\"board\"><p class=\"caption\">오전 9시</p><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f570-fe0f.png\"><span>시계</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\"><span>운동화</span></div></div></div>"
  },
  {
    "id": "BG-O1-02",
    "area": "오늘",
    "code": "O",
    "level": 1,
    "skill": "O2",
    "title": "책을 빌리러 왔어요",
    "scene": "scene:5",
    "prompt": "그림 속 책을 빌리는 곳은 어디인가요?",
    "options": [
      {
        "art": [
          "도서관"
        ],
        "text": "도서관",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "정류장"
        ],
        "text": "정류장",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f68f.png\">"
      }
    ],
    "correct": 0,
    "feedback": "책장이 놓인 도서관이에요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"책을 빌리러 왔어요\"><img class=\"hero\" data-scene=\"5\" alt=\"\" src=\"assets/scenes/scene-05.webp\"></div>"
  },
  {
    "id": "BG-O1-03",
    "area": "오늘",
    "code": "O",
    "level": 1,
    "skill": "O4",
    "title": "무엇을 하고 있나요?",
    "scene": "scene:9",
    "prompt": "그림 속 어르신은 지금 무엇을 하고 계세요?",
    "options": [
      {
        "art": [
          "운동화"
        ],
        "text": "산책하기",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\">"
      },
      {
        "art": [
          "전화기"
        ],
        "text": "전화하기",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/260e.png\">"
      }
    ],
    "correct": 1,
    "feedback": "전화기를 귀에 대고 이야기하고 계세요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"무엇을 하고 있나요?\"><img class=\"hero\" data-scene=\"9\" alt=\"\" src=\"assets/scenes/scene-09.webp\"></div>"
  },
  {
    "id": "BG-O2-01",
    "area": "오늘",
    "code": "O",
    "level": 2,
    "skill": "O1",
    "title": "공원 모임 달력",
    "scene": "date:5월;월,화,수,목,금;6,7,8,9,10;2",
    "prompt": "공원 모임으로 표시한 날은 무슨 요일인가요?",
    "options": [
      {
        "art": [
          "달력"
        ],
        "text": "화요일",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4c5.png\">"
      },
      {
        "art": [
          "달력"
        ],
        "text": "수요일",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4c5.png\">"
      },
      {
        "art": [
          "달력"
        ],
        "text": "목요일",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4c5.png\">"
      }
    ],
    "correct": 1,
    "feedback": "표시한 8일은 수요일 칸에 있어요.",
    "version": 1,
    "visual": "<div class=\"board date\"><b>5월 일정표</b><div class=\"cells\"><div><span>월</span><strong>6</strong></div><div><span>화</span><strong>7</strong></div><div class=\"reference\"><span>수</span><strong>8</strong></div><div><span>목</span><strong>9</strong></div><div><span>금</span><strong>10</strong></div></div></div>"
  },
  {
    "id": "BG-O2-02",
    "area": "오늘",
    "code": "O",
    "level": 2,
    "skill": "O2",
    "title": "시장에 있어요",
    "scene": "scene:8",
    "prompt": "지금 이 장면에 어울리는 장소 이름을 골라 보세요.",
    "options": [
      {
        "art": [
          "병원"
        ],
        "text": "병원",
        "visual": "<img class=\"icon\" src=\"assets/scenes/hospital.webp\" alt=\"\">"
      },
      {
        "art": [
          "집"
        ],
        "text": "집",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\">"
      },
      {
        "art": [
          "장바구니"
        ],
        "text": "시장",
        "visual": "<img class=\"icon\" src=\"assets/market/basket.webp\" alt=\"\">"
      }
    ],
    "correct": 2,
    "feedback": "물건을 진열한 가게가 있는 시장이에요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"시장에 있어요\"><img class=\"hero\" data-scene=\"8\" alt=\"\" src=\"assets/scenes/scene-08.webp\"></div>"
  },
  {
    "id": "BG-O2-03",
    "area": "오늘",
    "code": "O",
    "level": 2,
    "skill": "O3",
    "title": "도서관에서 도움을 받아요",
    "scene": "label:도서관에서 책을 빌려주는 분;도서관,책",
    "prompt": "책을 빌려주는 일을 하는 사람은 누구인가요?",
    "options": [
      {
        "art": [
          "도서관"
        ],
        "text": "도서관 직원",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "정류장"
        ],
        "text": "버스 기사",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f68f.png\">"
      },
      {
        "art": [
          "장바구니"
        ],
        "text": "시장 상인",
        "visual": "<img class=\"icon\" src=\"assets/market/basket.webp\" alt=\"\">"
      }
    ],
    "correct": 0,
    "feedback": "이 장면에서는 도서관 직원이 책을 빌려 줘요.",
    "version": 1,
    "visual": "<div class=\"board\"><p class=\"caption\">도서관에서 책을 빌려주는 분</p><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>도서관</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div></div></div>"
  },
  {
    "id": "BG-O3-01",
    "area": "오늘",
    "code": "O",
    "level": 3,
    "skill": "O1",
    "title": "오전과 오후 약속을 살펴요",
    "scene": "schedule:지금 오후 2시;오전 10시 산책,오후 3시 차 모임,오전 11시 장보기",
    "prompt": "안내판에서 오늘 아직 남은 약속은 무엇인가요?",
    "options": [
      {
        "art": [
          "운동화"
        ],
        "text": "오전 산책",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\">"
      },
      {
        "art": [
          "장바구니"
        ],
        "text": "오전 장보기",
        "visual": "<img class=\"icon\" src=\"assets/market/basket.webp\" alt=\"\">"
      },
      {
        "art": [
          "컵"
        ],
        "text": "오후 차 모임",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      }
    ],
    "correct": 2,
    "feedback": "오후 2시가 지난 뒤에 있는 약속은 오후 3시 차 모임이에요.",
    "version": 1,
    "visual": "<div class=\"board schedule\"><b>지금 오후 2시</b><p>오전 10시 산책,오후 3시 차 모임,오전 11시 장보기</p></div>"
  },
  {
    "id": "BG-O3-02",
    "area": "오늘",
    "code": "O",
    "level": 3,
    "skill": "O2",
    "title": "동네 안내판을 보세요",
    "scene": "label:현재 위치: 공원;공원,도서관",
    "prompt": "공원에서 도서관으로 가려고 해요. 안내판에서 지금 있는 곳은 어디인가요?",
    "options": [
      {
        "art": [
          "도서관"
        ],
        "text": "도서관",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "공원"
        ],
        "text": "공원",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\">"
      },
      {
        "art": [
          "집"
        ],
        "text": "집",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f3e0.png\">"
      }
    ],
    "correct": 1,
    "feedback": "안내판에 현재 위치가 공원으로 표시돼 있어요.",
    "version": 1,
    "visual": "<div class=\"board\"><p class=\"caption\">현재 위치: 공원</p><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f333.png\"><span>공원</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>도서관</span></div></div></div>"
  },
  {
    "id": "BG-O3-03",
    "area": "오늘",
    "code": "O",
    "level": 3,
    "skill": "O4",
    "title": "지금 하는 일과 다음 일",
    "scene": "schedule:지금: 도서관에서 책 반납;다음: 공원에서 걷기",
    "prompt": "지금 하고 있는 일은 무엇인가요?",
    "options": [
      {
        "art": [
          "책"
        ],
        "text": "책을 돌려줘요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "운동화"
        ],
        "text": "공원을 걸어요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\">"
      },
      {
        "art": [
          "컵"
        ],
        "text": "차를 마셔요",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      }
    ],
    "correct": 0,
    "feedback": "지금은 책을 돌려주고, 공원 걷기는 다음에 해요.",
    "version": 1,
    "visual": "<div class=\"board schedule\"><b>지금: 도서관에서 책 반납</b><p>다음: 공원에서 걷기</p></div>"
  },
  {
    "id": "BG-M1-01",
    "area": "기억",
    "code": "M",
    "level": 1,
    "skill": "M4",
    "title": "봤던 과일",
    "scene": "memory:사과",
    "prompt": "방금 본 과일을 고르세요.",
    "options": [
      {
        "art": [
          "배"
        ],
        "text": "배",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f350.png\">"
      },
      {
        "art": [
          "사과"
        ],
        "text": "사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      }
    ],
    "correct": 1,
    "feedback": "방금 본 과일은 사과였어요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div></div></div>"
  },
  {
    "id": "BG-M1-02",
    "area": "기억",
    "code": "M",
    "level": 1,
    "skill": "M4",
    "title": "현관에 둔 물건",
    "scene": "memory:열쇠",
    "prompt": "방금 본 물건을 고르세요.",
    "options": [
      {
        "art": [
          "열쇠"
        ],
        "text": "열쇠",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\">"
      },
      {
        "art": [
          "안경"
        ],
        "text": "안경",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\">"
      }
    ],
    "correct": 0,
    "feedback": "현관에 둔 물건은 열쇠였어요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\"><span>열쇠</span></div></div></div>"
  },
  {
    "id": "BG-M1-03",
    "area": "기억",
    "code": "M",
    "level": 1,
    "skill": "M4",
    "title": "차 마실 때 쓴 물건",
    "scene": "memory:컵",
    "prompt": "방금 본 물건을 고르세요.",
    "options": [
      {
        "art": [
          "주전자"
        ],
        "text": "주전자",
        "visual": "<img class=\"icon\" src=\"assets/icons/1f375.png\" alt=\"\">"
      },
      {
        "art": [
          "컵"
        ],
        "text": "컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      }
    ],
    "correct": 1,
    "feedback": "방금 본 물건은 컵이었어요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div></div></div>"
  },
  {
    "id": "BG-M2-01",
    "area": "기억",
    "code": "M",
    "level": 2,
    "skill": "M4",
    "title": "가방에 담았던 두 물건",
    "scene": "memory:책,안경",
    "prompt": "방금 본 두 가지가 모두 있는 보기는 어느 쪽인가요?",
    "options": [
      {
        "art": [
          "책",
          "안경"
        ],
        "text": "책과 안경",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\">"
      },
      {
        "art": [
          "책",
          "모자"
        ],
        "text": "책과 모자",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\">"
      },
      {
        "art": [
          "안경",
          "우산"
        ],
        "text": "안경과 우산",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\">"
      }
    ],
    "correct": 0,
    "feedback": "책과 안경을 보았어요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\"><span>안경</span></div></div></div>"
  },
  {
    "id": "BG-M2-02",
    "area": "기억",
    "code": "M",
    "level": 2,
    "skill": "M4",
    "title": "장바구니에서 본 두 가지",
    "scene": "memory:빵,우유",
    "prompt": "방금 본 두 가지가 모두 있는 보기는 어느 쪽인가요?",
    "options": [
      {
        "art": [
          "빵",
          "사과"
        ],
        "text": "빵과 사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      },
      {
        "art": [
          "우유",
          "사과"
        ],
        "text": "우유와 사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      },
      {
        "art": [
          "빵",
          "우유"
        ],
        "text": "빵과 우유",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      }
    ],
    "correct": 2,
    "feedback": "빵과 우유를 보았어요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><span>빵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div></div></div>"
  },
  {
    "id": "BG-M2-03",
    "area": "기억",
    "code": "M",
    "level": 2,
    "skill": "M4",
    "title": "산책에 챙겼던 물건",
    "scene": "memory:모자,신발",
    "prompt": "방금 본 두 가지가 모두 있는 보기는 어느 쪽인가요?",
    "options": [
      {
        "art": [
          "모자",
          "장갑"
        ],
        "text": "모자와 장갑",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e4.png\">"
      },
      {
        "art": [
          "모자",
          "신발"
        ],
        "text": "모자와 신발",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\">"
      },
      {
        "art": [
          "신발",
          "가방"
        ],
        "text": "신발과 가방",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\">"
      }
    ],
    "correct": 1,
    "feedback": "모자와 신발을 보았어요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><span>모자</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\"><span>신발</span></div></div></div>"
  },
  {
    "id": "BG-M3-01",
    "area": "기억",
    "code": "M",
    "level": 3,
    "skill": "M2",
    "title": "본 차례를 거꾸로",
    "scene": "memory:컵,사과,책",
    "prompt": "방금 본 차례를 거꾸로 고르세요.",
    "options": [
      {
        "art": [
          "책",
          "사과",
          "컵"
        ],
        "text": "책 → 사과 → 컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      },
      {
        "art": [
          "컵",
          "사과",
          "책"
        ],
        "text": "컵 → 사과 → 책",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "사과",
          "책",
          "컵"
        ],
        "text": "사과 → 책 → 컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      }
    ],
    "correct": 0,
    "feedback": "컵, 사과, 책의 반대 차례는 책, 사과, 컵이에요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div></div></div>"
  },
  {
    "id": "BG-M3-02",
    "area": "기억",
    "code": "M",
    "level": 3,
    "skill": "M4",
    "title": "세 가지가 있던 차례",
    "scene": "memory:빵,양파,우유",
    "prompt": "방금 본 차례와 같은 보기를 고르세요.",
    "options": [
      {
        "art": [
          "빵",
          "우유",
          "양파"
        ],
        "text": "빵 → 우유 → 양파",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9c5.png\">"
      },
      {
        "art": [
          "양파",
          "빵",
          "우유"
        ],
        "text": "양파 → 빵 → 우유",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9c5.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      },
      {
        "art": [
          "빵",
          "양파",
          "우유"
        ],
        "text": "빵 → 양파 → 우유",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9c5.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      }
    ],
    "correct": 2,
    "feedback": "처음부터 빵, 양파, 우유였어요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><span>빵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9c5.png\"><span>양파</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div></div></div>"
  },
  {
    "id": "BG-M3-03",
    "area": "기억",
    "code": "M",
    "level": 3,
    "skill": "M2",
    "title": "현관 선반 가운데 기억하기",
    "scene": "memory:우산,책,가방",
    "prompt": "방금 본 세 물건 중 가운데에 있던 것을 고르세요.",
    "options": [
      {
        "art": [
          "우산"
        ],
        "text": "우산",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\">"
      },
      {
        "art": [
          "책"
        ],
        "text": "책",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "가방"
        ],
        "text": "가방",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\">"
      }
    ],
    "correct": 1,
    "feedback": "세 물건 가운데에는 책이 있었어요.",
    "version": 1,
    "visual": "<div class=\"board memory\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\"><span>우산</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\"><span>가방</span></div></div></div>"
  },
  {
    "id": "BG-A1-01",
    "area": "집중",
    "code": "A",
    "level": 1,
    "skill": "A1",
    "title": "빨래에서 장갑 찾기",
    "scene": "row:장갑,모자,신발",
    "prompt": "그림에서 장갑을 찾아 고르세요.",
    "options": [
      {
        "art": [
          "장갑"
        ],
        "text": "장갑",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e4.png\">"
      },
      {
        "art": [
          "모자"
        ],
        "text": "모자",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\">"
      }
    ],
    "correct": 0,
    "feedback": "장갑을 골랐어요.",
    "version": 1,
    "visual": "<div class=\"board row\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e4.png\"><span>장갑</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><span>모자</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\"><span>신발</span></div></div></div>"
  },
  {
    "id": "BG-A1-02",
    "area": "집중",
    "code": "A",
    "level": 1,
    "skill": "A1",
    "title": "과일 놓인 선반에서",
    "scene": "row:사과,배,당근",
    "prompt": "그림에서 배를 찾아 고르세요.",
    "options": [
      {
        "art": [
          "사과"
        ],
        "text": "사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      },
      {
        "art": [
          "배"
        ],
        "text": "배",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f350.png\">"
      }
    ],
    "correct": 1,
    "feedback": "배를 골랐어요.",
    "version": 1,
    "visual": "<div class=\"board row\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f350.png\"><span>배</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f955.png\"><span>당근</span></div></div></div>"
  },
  {
    "id": "BG-A1-03",
    "area": "집중",
    "code": "A",
    "level": 1,
    "skill": "A1",
    "title": "물건 중 열쇠 찾기",
    "scene": "row:책,열쇠,안경",
    "prompt": "그림에서 열쇠를 찾아 고르세요.",
    "options": [
      {
        "art": [
          "열쇠"
        ],
        "text": "열쇠",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\">"
      },
      {
        "art": [
          "안경"
        ],
        "text": "안경",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\">"
      }
    ],
    "correct": 0,
    "feedback": "열쇠를 골랐어요.",
    "version": 1,
    "visual": "<div class=\"board row\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\"><span>열쇠</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\"><span>안경</span></div></div></div>"
  },
  {
    "id": "BG-A2-01",
    "area": "집중",
    "code": "A",
    "level": 2,
    "skill": "A1",
    "title": "목록과 바구니",
    "scene": "compare:사과,우유,양파;사과,우유",
    "prompt": "목록에는 있고 바구니에는 없는 물건을 고르세요.",
    "options": [
      {
        "art": [
          "우유"
        ],
        "text": "우유",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      },
      {
        "art": [
          "사과"
        ],
        "text": "사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      },
      {
        "art": [
          "양파"
        ],
        "text": "양파",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9c5.png\">"
      }
    ],
    "correct": 2,
    "feedback": "양파가 바구니에 없어요.",
    "version": 1,
    "visual": "<div class=\"board grid\"><div class=\"track\"><b>목록</b><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9c5.png\"><span>양파</span></div></div></div><div class=\"track\"><b>지금 있는 것</b><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div></div></div></div>"
  },
  {
    "id": "BG-A2-02",
    "area": "집중",
    "code": "A",
    "level": 2,
    "skill": "A2",
    "title": "줄을 끝까지 살펴봐요",
    "scene": "grid:컵,꽃,컵;책,꽃,모자",
    "prompt": "그림을 줄마다 살펴보고 꽃이 몇 개인지 고르세요.",
    "options": [
      {
        "art": [
          "꽃"
        ],
        "text": "꽃 1개",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\">"
      },
      {
        "art": [
          "꽃",
          "꽃"
        ],
        "text": "꽃 2개",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\">"
      },
      {
        "art": [
          "꽃",
          "꽃",
          "꽃"
        ],
        "text": "꽃 3개",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\">"
      }
    ],
    "correct": 1,
    "feedback": "윗줄에 하나, 아랫줄에 하나로 두 개예요.",
    "version": 1,
    "visual": "<div class=\"board grid\"><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\"><span>꽃</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div></div></div><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\"><span>꽃</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><span>모자</span></div></div></div></div>"
  },
  {
    "id": "BG-A2-03",
    "area": "집중",
    "code": "A",
    "level": 2,
    "skill": "A1",
    "title": "가방에 빠진 물건",
    "scene": "compare:책,안경,열쇠;책,열쇠",
    "prompt": "준비물 표에는 있지만 가방에 없는 물건을 고르세요.",
    "options": [
      {
        "art": [
          "안경"
        ],
        "text": "안경",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\">"
      },
      {
        "art": [
          "책"
        ],
        "text": "책",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "열쇠"
        ],
        "text": "열쇠",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\">"
      }
    ],
    "correct": 0,
    "feedback": "가방에 안경이 없어요.",
    "version": 1,
    "visual": "<div class=\"board grid\"><div class=\"track\"><b>목록</b><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\"><span>안경</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\"><span>열쇠</span></div></div></div><div class=\"track\"><b>지금 있는 것</b><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f511.png\"><span>열쇠</span></div></div></div></div>"
  },
  {
    "id": "BG-A3-01",
    "area": "집중",
    "code": "A",
    "level": 3,
    "skill": "A4",
    "title": "찾는 그림이 바뀌어요",
    "scene": "countrows:사과,우유,사과,빵;우유,빵,사과,우유",
    "prompt": "윗줄은 사과, 아랫줄은 우유를 세어 보세요. 맞는 수를 고르세요.",
    "options": [
      {
        "art": [
          "사과",
          "우유"
        ],
        "text": "사과 1개 / 우유 2개",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      },
      {
        "art": [
          "사과",
          "우유"
        ],
        "text": "사과 2개 / 우유 2개",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      },
      {
        "art": [
          "사과",
          "우유"
        ],
        "text": "사과 2개 / 우유 1개",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      }
    ],
    "correct": 1,
    "feedback": "윗줄 사과 둘, 아랫줄 우유 둘이에요.",
    "version": 1,
    "visual": "<div class=\"board grid\"><div class=\"track\"><b>윗줄</b><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><span>빵</span></div></div></div><div class=\"track\"><b>아랫줄</b><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><span>빵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div></div></div></div>"
  },
  {
    "id": "BG-A3-02",
    "area": "집중",
    "code": "A",
    "level": 3,
    "skill": "A1",
    "title": "두 조건을 함께 살펴요",
    "scene": "symbols:줄무늬 원,점무늬 원,줄무늬 네모,빈 원",
    "prompt": "동그랗고 줄무늬가 있는 그림을 고르세요.",
    "options": [
      {
        "art": [
          "점무늬 원"
        ],
        "text": "점무늬 원",
        "visual": "<span class=\"drawn circle dotted\" aria-hidden=\"true\"></span>"
      },
      {
        "art": [
          "줄무늬 네모"
        ],
        "text": "줄무늬 네모",
        "visual": "<span class=\"drawn square striped\" aria-hidden=\"true\"></span>"
      },
      {
        "art": [
          "줄무늬 원"
        ],
        "text": "줄무늬 원",
        "visual": "<span class=\"drawn circle striped\" aria-hidden=\"true\"></span>"
      }
    ],
    "correct": 2,
    "feedback": "동그란 모양과 줄무늬를 모두 가진 그림이에요.",
    "version": 1,
    "visual": "<div class=\"board symbols\"><div class=\"tiles\"><div class=\"tile\"><span class=\"drawn circle striped\" aria-hidden=\"true\"></span><span>줄무늬 원</span></div><div class=\"tile\"><span class=\"drawn circle dotted\" aria-hidden=\"true\"></span><span>점무늬 원</span></div><div class=\"tile\"><span class=\"drawn square striped\" aria-hidden=\"true\"></span><span>줄무늬 네모</span></div><div class=\"tile\"><span class=\"drawn circle clear\" aria-hidden=\"true\"></span><span>빈 원</span></div></div></div>"
  },
  {
    "id": "BG-A3-03",
    "area": "집중",
    "code": "A",
    "level": 3,
    "skill": "A2",
    "title": "꽃이 빠진 줄",
    "scene": "grid:꽃,책,꽃;컵,주전자,컵;책,꽃,모자",
    "prompt": "세 줄을 모두 살펴보세요. 꽃이 하나도 없는 줄은 어디인가요?",
    "options": [
      {
        "art": [
          "선1"
        ],
        "text": "첫째 줄",
        "visual": "<span class=\"drawn linepick s1\" aria-hidden=\"true\"></span>"
      },
      {
        "art": [
          "선2"
        ],
        "text": "둘째 줄",
        "visual": "<span class=\"drawn linepick s2\" aria-hidden=\"true\"></span>"
      },
      {
        "art": [
          "선3"
        ],
        "text": "셋째 줄",
        "visual": "<span class=\"drawn linepick s3\" aria-hidden=\"true\"></span>"
      }
    ],
    "correct": 1,
    "feedback": "둘째 줄에는 컵과 주전자만 있어요.",
    "version": 1,
    "visual": "<div class=\"board grid\"><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\"><span>꽃</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\"><span>꽃</span></div></div></div><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div><div class=\"tile\"><img class=\"icon\" src=\"assets/icons/1f375.png\" alt=\"\"><span>주전자</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\"><span>컵</span></div></div></div><div class=\"track\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f33c.png\"><span>꽃</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><span>모자</span></div></div></div></div>"
  },
  {
    "id": "BG-E1-01",
    "area": "계획",
    "code": "E",
    "level": 1,
    "skill": "E1",
    "title": "비 오기 전에 챙겨요",
    "scene": "scene:4",
    "prompt": "비를 피할 물건을 하나 고르세요.",
    "options": [
      {
        "art": [
          "우산"
        ],
        "text": "우산",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\">"
      },
      {
        "art": [
          "신발"
        ],
        "text": "신발",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\">"
      }
    ],
    "correct": 0,
    "feedback": "비를 피하려면 우산을 챙겨요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"비 오기 전에 챙겨요\"><img class=\"hero\" data-scene=\"4\" alt=\"\" src=\"assets/scenes/scene-04.webp\"></div>"
  },
  {
    "id": "BG-E1-02",
    "area": "계획",
    "code": "E",
    "level": 1,
    "skill": "E2",
    "title": "편지 보내기",
    "scene": "label:편지를 부치려고 해요;편지,연필",
    "prompt": "가장 먼저 무엇을 할까요?",
    "options": [
      {
        "art": [
          "우체통"
        ],
        "text": "우체통에 넣기",
        "visual": "<img class=\"icon\" src=\"assets/scenes/mailbox.webp\" alt=\"\">"
      },
      {
        "art": [
          "연필"
        ],
        "text": "편지 쓰기",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/270e.png\">"
      }
    ],
    "correct": 1,
    "feedback": "먼저 편지를 쓰고, 그 뒤에 부쳐요.",
    "version": 1,
    "visual": "<div class=\"board\"><p class=\"caption\">편지를 부치려고 해요</p><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2709.png\"><span>편지</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/270e.png\"><span>연필</span></div></div></div>"
  },
  {
    "id": "BG-E1-03",
    "area": "계획",
    "code": "E",
    "level": 1,
    "skill": "E1",
    "title": "차를 마실 준비",
    "scene": "scene:3",
    "prompt": "차를 담을 물건을 준비해요. 무엇을 챙길까요?",
    "options": [
      {
        "art": [
          "컵"
        ],
        "text": "컵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2615.png\">"
      },
      {
        "art": [
          "운동화"
        ],
        "text": "운동화",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f45f.png\">"
      }
    ],
    "correct": 0,
    "feedback": "차를 담을 컵을 챙겨요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"차를 마실 준비\"><img class=\"hero\" data-scene=\"3\" alt=\"\" src=\"assets/scenes/scene-03.webp\"></div>"
  },
  {
    "id": "BG-E2-01",
    "area": "계획",
    "code": "E",
    "level": 2,
    "skill": "E1",
    "title": "시장에 갈 가방",
    "scene": "scene:8",
    "prompt": "비를 피하고 산 물건도 담으려면 무엇을 챙길까요?",
    "options": [
      {
        "art": [
          "우산",
          "장바구니"
        ],
        "text": "우산과 장바구니",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\"><img class=\"icon\" src=\"assets/market/basket.webp\" alt=\"\">"
      },
      {
        "art": [
          "우산",
          "책"
        ],
        "text": "우산과 책",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      },
      {
        "art": [
          "모자",
          "안경"
        ],
        "text": "모자와 안경",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f453.png\">"
      }
    ],
    "correct": 0,
    "feedback": "우산으로 비를 피하고 장바구니에 물건을 담아요.",
    "version": 1,
    "visual": "<div class=\"scene\" aria-label=\"시장에 갈 가방\"><img class=\"hero\" data-scene=\"8\" alt=\"\" src=\"assets/scenes/scene-08.webp\"></div>"
  },
  {
    "id": "BG-E2-02",
    "area": "계획",
    "code": "E",
    "level": 2,
    "skill": "E2",
    "title": "도서관 갈 차례",
    "scene": "label:책을 반납하러 가요;책,가방,도서관",
    "prompt": "어떤 차례로 하면 될까요?",
    "options": [
      {
        "art": [
          "도서관",
          "책",
          "가방"
        ],
        "text": "반납하기 → 책 챙기기 → 출발",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\">"
      },
      {
        "art": [
          "책",
          "도서관",
          "가방"
        ],
        "text": "책 챙기기 → 반납하기 → 출발",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\">"
      },
      {
        "art": [
          "책",
          "가방",
          "도서관"
        ],
        "text": "책 챙기기 → 출발 → 반납하기",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\">"
      }
    ],
    "correct": 2,
    "feedback": "책을 챙겨서 출발한 뒤 도서관에서 반납해요.",
    "version": 1,
    "visual": "<div class=\"board\"><p class=\"caption\">책을 반납하러 가요</p><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>책</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f45c.png\"><span>가방</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f4d7.png\"><span>도서관</span></div></div></div>"
  },
  {
    "id": "BG-E2-03",
    "area": "계획",
    "code": "E",
    "level": 2,
    "skill": "E3",
    "title": "표시한 것은 두고 가요",
    "scene": "marked:사과,빵,우유;0",
    "prompt": "가위표가 없는 두 물건을 고르세요.",
    "options": [
      {
        "art": [
          "사과",
          "우유"
        ],
        "text": "사과와 우유",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      },
      {
        "art": [
          "빵",
          "우유"
        ],
        "text": "빵과 우유",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      },
      {
        "art": [
          "사과",
          "빵"
        ],
        "text": "사과와 빵",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\">"
      }
    ],
    "correct": 1,
    "feedback": "가위표가 있는 사과를 빼면 빵과 우유가 남아요.",
    "version": 1,
    "visual": "<div class=\"board\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span><b class=\"cross\" aria-label=\"가위표\">×</b></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><span>빵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span></div></div></div>"
  },
  {
    "id": "BG-E3-01",
    "area": "계획",
    "code": "E",
    "level": 3,
    "skill": "E1",
    "title": "이미 우산은 챙겼어요",
    "scene": "label:비를 피하고 장도 봐요;우산,장바구니",
    "prompt": "우산은 가방에 넣었어요. 산 물건을 담으려면 무엇을 더 챙길까요?",
    "options": [
      {
        "art": [
          "모자"
        ],
        "text": "모자",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f9e2.png\">"
      },
      {
        "art": [
          "장바구니"
        ],
        "text": "장바구니",
        "visual": "<img class=\"icon\" src=\"assets/market/basket.webp\" alt=\"\">"
      },
      {
        "art": [
          "우산"
        ],
        "text": "우산",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\">"
      }
    ],
    "correct": 1,
    "feedback": "우산은 준비했으니 물건을 담을 장바구니를 챙겨요.",
    "version": 1,
    "visual": "<div class=\"board\"><p class=\"caption\">비를 피하고 장도 봐요</p><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/2602.png\"><span>우산</span></div><div class=\"tile\"><img class=\"icon\" src=\"assets/market/basket.webp\" alt=\"\"><span>장바구니</span></div></div></div>"
  },
  {
    "id": "BG-E3-02",
    "area": "계획",
    "code": "E",
    "level": 3,
    "skill": "E4",
    "title": "정리 기준이 바뀌었어요",
    "scene": "symbols:줄무늬 원,점무늬 원,줄무늬 네모,점무늬 네모",
    "prompt": "처음에는 무늬로 나눴어요. 이제 모양으로 나누면 같은 쪽에 놓을 두 그림은 무엇인가요?",
    "options": [
      {
        "art": [
          "줄무늬 원",
          "줄무늬 네모"
        ],
        "text": "줄무늬 원과 줄무늬 네모",
        "visual": "<span class=\"drawn circle striped\" aria-hidden=\"true\"></span><span class=\"drawn square striped\" aria-hidden=\"true\"></span>"
      },
      {
        "art": [
          "점무늬 원",
          "점무늬 네모"
        ],
        "text": "점무늬 원과 점무늬 네모",
        "visual": "<span class=\"drawn circle dotted\" aria-hidden=\"true\"></span><span class=\"drawn square dotted\" aria-hidden=\"true\"></span>"
      },
      {
        "art": [
          "줄무늬 원",
          "점무늬 원"
        ],
        "text": "줄무늬 원과 점무늬 원",
        "visual": "<span class=\"drawn circle striped\" aria-hidden=\"true\"></span><span class=\"drawn circle dotted\" aria-hidden=\"true\"></span>"
      }
    ],
    "correct": 2,
    "feedback": "기준이 모양으로 바뀌었으니 두 원을 같은 쪽에 놓아요.",
    "version": 1,
    "visual": "<div class=\"board symbols\"><div class=\"tiles\"><div class=\"tile\"><span class=\"drawn circle striped\" aria-hidden=\"true\"></span><span>줄무늬 원</span></div><div class=\"tile\"><span class=\"drawn circle dotted\" aria-hidden=\"true\"></span><span>점무늬 원</span></div><div class=\"tile\"><span class=\"drawn square striped\" aria-hidden=\"true\"></span><span>줄무늬 네모</span></div><div class=\"tile\"><span class=\"drawn square dotted\" aria-hidden=\"true\"></span><span>점무늬 네모</span></div></div></div>"
  },
  {
    "id": "BG-E3-03",
    "area": "계획",
    "code": "E",
    "level": 3,
    "skill": "E3",
    "title": "담지 않을 것을 두 가지 빼요",
    "scene": "marked:빵,우유,사과,배;1,3",
    "prompt": "가위표가 붙은 두 물건을 빼면 무엇을 담을까요?",
    "options": [
      {
        "art": [
          "빵",
          "사과"
        ],
        "text": "빵과 사과",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\">"
      },
      {
        "art": [
          "빵",
          "우유"
        ],
        "text": "빵과 우유",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\">"
      },
      {
        "art": [
          "사과",
          "배"
        ],
        "text": "사과와 배",
        "visual": "<img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f350.png\">"
      }
    ],
    "correct": 0,
    "feedback": "우유와 배에 가위표가 있어요. 빵과 사과만 담아요.",
    "version": 1,
    "visual": "<div class=\"board\"><div class=\"tiles\"><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f35e.png\"><span>빵</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f95b.png\"><span>우유</span><b class=\"cross\" aria-label=\"가위표\">×</b></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f34e.png\"><span>사과</span></div><div class=\"tile\"><img class=\"icon\" alt=\"\" src=\"assets/icons/1f350.png\"><span>배</span><b class=\"cross\" aria-label=\"가위표\">×</b></div></div></div>"
  }
];
