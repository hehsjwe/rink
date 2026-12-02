# ART DIRECTION — STRATA

> STEP 2-A · 작성 2026-12-02 · 상태: **PROPOSED** (STEP 2-B Style Anchor로 검증 후 CONFIRMED)
> 이 문서는 무드·색·타이포그래피·UI의 기준이다. 공간은 `SPATIAL_DESIGN.md`, 조명은 `LIGHTING_DESIGN.md`, 재질은 `MATERIAL_SYSTEM.md`, 불변 규칙은 `VISUAL_DNA.md`.

## 1. 무드
| 키워드 | 의미 |
|---|---|
| **Geological time** | 인간보다 훨씬 긴 시간. 서두르지 않는 카메라, 느린 움직임 |
| **Mass and precision** | 거대한 돌의 질량 vs 머리카락처럼 얇은 정밀 금속 |
| **Warm light in cold dark** | 차갑고 어두운 세계 속 따뜻한 등불 하나 |
| **Reverent discovery** | 경외 속에서 하나씩 읽어 내는 기쁨 |
| **Silence** | 비어 있음, 여백, 소리 없는 순간이 연출의 일부 |

**한 줄 기준:** *"사진처럼 무겁고, 박물관처럼 조용하며, 등불처럼 따뜻하다."*
**피해야 할 인상:** 게임 던전, 판타지 마법, 사이버펑크, 공포, SF 우주선 내부, 레퍼런스(적색·큐브·회로).

## 2. 컬러 시스템

### 2.1 토큰
| 그룹 | 토큰 | 값 | 사용처 |
|---|---|---|---|
| **Background** | `bg.abyss` | `#07080A` | 페이지 배경, 최심부, 암전 |
| | `bg.basalt` | `#111316` | UI 패널 바탕(반투명 80%) |
| | `bg.slate` | `#1B1E22` | 카드·포커스 패널 |
| **Primary** (세계의 질량: 돌) | `stone.ash` | `#4A4844` | 3D 중간톤 기준, UI 구분선 대체 |
| | `stone.lime` | `#8E877C` | RIM·I의 밝은 돌 |
| | `stone.sand` | `#7A6550` | I 사암 밴드 |
| **Secondary** (금속) | `metal.bronze` | `#8A6B44` | I 장비 |
| | `metal.verdigris` | `#4E6B60` | 녹청 |
| | `metal.alloy` | `#B4B6B8` | Keeper 합금, UI 얇은 선(드물게) |
| **Emissive** | `light.sky` | `#9FB2C4` | Skyfall(입구의 하늘빛) |
| | `light.dormant` | `#C98B4A` | 잠든 이음새(매우 약하게) |
| | `light.record` | `#E8B872` | **깨어난 기록** — 금빛 |
| | `light.seeker` | `#FFE2BE` | 등불(약 3800K) |
| **Accent** (희소) | `accent.lumen` | `#7FE6D6` | **CODEX 각성, III 광물 맥, 선택된(활성) 상태**에만. 한 화면 1% 이하 |
| **Text** | `text.bone` | `#E9E4DA` | 주 텍스트 |
| | `text.dust` | `#A39C90` | 보조 텍스트·라벨 |
| | `text.faint` | `#6B665E` | 비활성·장식 숫자(정보 전달에 단독 사용 금지) |
| | `text.record` | `#E8B872` | 기록 인용문 |
| **Interaction** | `ui.hover` | `light.record` 40% 글로우 + 밑줄 | 호버 |
| | `ui.focus` | `light.seeker` 1.5px 링 | 키보드 포커스 |
| | `ui.active` | `accent.lumen` | 선택·진행 중 |
| | `ui.disabled` | `text.faint` | 비활성 |
| | `ui.alert` | `#B97456` (녹슨 구리, 저채도) | 오류 — 극히 드묾 |

### 2.2 사용 원칙
- **색은 빛에서 온다.** 3D 세계의 채색은 거의 무채색(돌·금속)이고, 색감은 조명·발광·안개가 만든다.
- 화면 색 비율(챔버 기준): 무채 어둠 70% · 돌 중간톤 20% · 따뜻한 빛(Seeker·기록) 8% · 청록 액센트 ≤ 2%.
- **포화된 빨강·마젠타·보라 사용 금지**(레퍼런스·사이버펑크와의 거리).
- 장면별 색 이동: RIM 청회 → I 회갈·앰버 → II 중성 슬레이트·금 → III 심청흑·청록 → IV 흑 → 금·청록(각성) (`LIGHTING_DESIGN.md §3`).
- 대비: `text.bone`/`text.dust` on `bg.abyss` 모두 WCAG AA 이상. `text.faint`는 정보 전달용으로 쓰지 않음.

## 3. 타이포그래피 (English, OFL)

### 3.1 서체 조합 후보
| 안 | Display | Body / UI | Record Data | 인상 |
|---|---|---|---|---|
| **A (추천)** | **Cormorant Garamond** (Light/Regular, 대문자 자간 넓게) | **Inter** | **IBM Plex Mono** | 비석에 새긴 고전 각인 + 현대적 가독성. 세계의 "기록"과 가장 잘 맞음 |
| B | Marcellus (로마 비문체) | Inter | JetBrains Mono | 더 조각적·의식적. 다소 판타지 쪽으로 기울 위험 |
| C | Archivo (Expanded 폭) | Archivo | IBM Plex Mono | 건축 도면 같은 현대적 인상. 고대성 약함 |

모두 OFL(무료, 웹 사용 가능) — 최종 선택 시 라이선스 재확인. 라틴 서브셋 WOFF2로 용량 최소화.

### 3.2 위계 (안 A 기준)
| 역할 | 서체 · 굵기 | 크기 (데스크톱 / 모바일) | 스타일 |
|---|---|---|---|
| 대형 타이틀 (`STRATA`) | Cormorant Garamond Light | clamp(64px, 11vw, 184px) / 56px | 대문자, 자간 0.22em |
| 챕터 번호 | Cormorant Garamond Regular | 20px / 16px | 로마 숫자 `I · II · III · IV`, `text.dust` |
| 챕터 제목 | Cormorant Garamond Regular | clamp(32px, 3.6vw, 52px) / 28px | 대문자, 자간 0.12em |
| 설명 텍스트 | Inter 400 | 17px, 행간 1.65, 최대 40ch / 16px | `text.bone` 90% |
| 기록 데이터 (레이어 번호·깊이·연대) | IBM Plex Mono 400 | 12px / 11px | 대문자, 자간 0.08em, `text.dust` |
| 기록 인용문 | Cormorant Garamond Italic | 22px / 19px | `text.record` |
| 내비게이션·버튼 | Inter 500 | 12–13px | 대문자, 자간 0.1em |
| 깊이 게이지 숫자 | IBM Plex Mono | 11px | `0 m` → `1,080 m` |

## 4. UI 언어
- **얇음:** 1px 선(`text.dust` 30%), 테두리 없는 버튼(텍스트 + 밑줄), 반투명 패널(`bg.basalt` 80% + 배경 흐림 약하게).
- **깊이 게이지(Depth Gauge):** 화면 오른쪽 가장자리의 세로 눈금 = 스크롤 진행률. 현재 깊이(m)와 지층 이름 표시. 레퍼런스의 `01 / 03` 카운터 대신 세계관 고유의 진행 표시.
- **기록 패널(클릭 시):** 레이어 번호·깊이·시대(모노) → 인용문(세리프 이탤릭) → 설명(산세리프). 화면 한쪽 35% 폭, 모바일은 하단 시트.
- **사운드 토글·진입 화면:** `Take the lamp` / `Enter in silence`.
- 아이콘 최소화. 필요한 것만 1.5px 라인 아이콘.
- UI는 3D를 가리지 않는다: 텍스트는 데스크톱 좌/우 30%, 모바일 하단 35% 영역(`SPATIAL_DESIGN.md §5`).

## 5. 이미지 톤 (콘셉트·키프레임 생성 기준)
사진적 사실감(physically plausible), 대형 포맷 필름 같은 미세 그레인, 낮은 채도, 넓은 다이내믹 레인지(어둠 속 디테일 유지), 일러스트·페인팅 느낌 금지. 상세 프롬프트 규칙은 `VISUAL_DNA.md`·`HIGGSFIELD_CONCEPT_PROMPTS.md`.
