# DESIGN BIBLE

> 프로젝트의 **단일 기준 문서**. 모든 디자인·기술 결정은 여기에 기록되고, 다른 문서와 충돌하면 이 문서가 우선한다.
> 상태 표기: **CONFIRMED** (사용자 확정) · **PROPOSED** (전문가 제안, 미승인) · **PENDING** (결정/확인 필요)
> 최종 갱신: 2026-12-03 (STEP 2-C Storyboard·Camera·Graybox 반영). 변경 시 하단 Change Log에 날짜와 근거를 남긴다.

---

## 1. 불변 원칙 (Production Principles)

| # | 원칙 | 상태 |
|---|---|---|
| P1 | **시각적 완성도 최우선** — 단순한 3D 기술 데모가 아닌 독창적 시네마틱 웹 경험. 단 사용성·안정성은 포기하지 않는다 | CONFIRMED |
| P2 | 레퍼런스는 **원리만** 계승한다. 색·형태·메타포·서체를 복제하지 않는다 | CONFIRMED |
| P3 | 사용자가 조작하는 것은 **실시간 3D**. 영상으로 인터랙션을 대체하지 않는다 | CONFIRMED |
| P4 | 하나의 세계, 하나의 메타포를 끝까지 유지한다. 모든 오브젝트는 세계 규칙에서 나온다 | CONFIRMED (STRATA 선정으로 확정) |
| P5 | 시각 품질 집중 영역: Cinematic Composition · Environmental Scale · Spatial Depth · High-quality Geometry · Realistic Materials · Lighting & Shadows · Camera Choreography · Motion Quality · **Interactive Lighting** · Visual Consistency | CONFIRMED |
| P6 | 단일 색온도/색상 + 희소한 보색. 보색은 의미 있는 것(상호작용·클라이맥스)에만 | PROPOSED |
| P7 | 모든 프레임에 전경·중경·원경과 **3개 이상의 깊이 단서**, 모든 장면에 **인간 스케일 기준물** | PROPOSED |
| P8 | 디테일은 3개 주파수(큰 형태/중간 분할/미세 표면)로 존재한다 | PROPOSED |
| P9 | 광원은 세계 안에 존재한다(diegetic). 어둠은 결함이 아니라 재료다 — 빛이 닿는 곳만 드러난다 | PROPOSED |
| P10 | 카메라는 연속적이다. 컷 대신 공간적 전환 | PROPOSED |
| P11 | 메인 상태(시각·사운드)는 scroll progress의 순수 함수(역방향 대칭) | PROPOSED |
| P12 | 장식용 인터랙션 금지. 호버·클릭·조명 반응은 세계 안에서 의미를 가진다 | CONFIRMED |
| P13 | 임시 모델은 `PLACEHOLDER`로 표시하며 최종이라 주장하지 않는다 | CONFIRMED |
| P14 | 측정·확인하지 않은 성능·기능·품질을 보고하지 않는다 | CONFIRMED |
| P15 | Higgsfield 크레딧은 **모든 유료 생성 전 사전 보고(목적·모델·수량·예상 크레딧·누적 사용량·남은 프로젝트 예산) → 사용자 승인 후에만** 사용. Phase 예산 초과·Reserve 사용도 승인 필요. 일괄 사용 금지 | CONFIRMED |
| P18 | **크레딧 절감은 품질이 아니라 제작 방식으로** — Higgsfield는 시각적 영향력이 큰 핵심 에셋에만, 반복·단순 구조물은 절차적, 복잡한 3D는 소량 생성 후 Blender 수정·재활용, 1K 탐색 후 확정만 2K, 카메라 테스트는 three.js/Blender, 분석 없는 재생성 금지 | CONFIRMED |
| P16 | **시각적 품질을 낮추는 결정은 임의로 하지 않는다.** 품질-성능/비용 충돌은 원인·대안·품질 차이를 보고하고 사용자가 결정 | CONFIRMED |
| P17 | 사용 권한이 확인되지 않은 제3자 레퍼런스(영상·프레임)는 **내부 분석용으로만** 보관하고 저장소·배포본에 포함하지 않는다 | CONFIRMED |

## 2. 금지 목록 (Anti-patterns)
기본 도형 몇 개로 된 데모 · 네온 사이버펑크 템플릿 · 블룸/파티클로 디테일 가리기 · 저해상도 반복 텍스처 · OrbitControls식 원점 공전 · 선형 보간 카메라 · 장면마다 다른 재질 언어 · 의미 없는 복잡한 UI · 작동하지 않는 버튼 · 영상 재생을 인터랙티브 3D라고 주장하기 · 자동재생 사운드 · 레퍼런스 원본 콘텐츠의 커밋/배포.

## 3. 결정 기록

### 3.1 세계관
| 항목 | 내용 | 상태 |
|---|---|---|
| 기본 세계관 | **A. STRATA** — 시간을 빛의 퇴적층으로 기록한 문명의 거대 수직 지하 공간 | **CONFIRMED** |
| 결합 요소 | B. HADAL CHOIR의 **마우스 기반 조명 인터랙션**("Seeker Light": 커서 = 방문자의 빛) | **CONFIRMED** |
| 경험의 중심 | 거대한 수직 지하 공간 · 압도적인 구조물 · 지층에 저장된 기록 · 신비로운 에너지 · 어두운 공간 | **CONFIRMED** |
| 핵심 동작 | Scroll = 공간 깊숙이 하강 / Mouse = 주변 구조물에 빛이 반응 / Click = 카메라가 오브젝트에 접근해 세부 탐색 | **CONFIRMED** |
| 세부 색상·재질·구조물 형태·공간 구성 | STEP 2-A 설계안: `WORLD_BUILDING.md`·`SPATIAL_DESIGN.md`·`LIGHTING_DESIGN.md`·`MATERIAL_SYSTEM.md`·`ART_DIRECTION.md`·`VISUAL_DNA.md`. **`CREATIVE_CONCEPTS.md` STRATA 초안의 챕터 팔레트(특히 CH2 적동색)는 폐기** — 레퍼런스 적색과의 거리 확보 | PROPOSED → STEP 2-B 이미지 검증 후 CONFIRMED |
| CODEX | D2 SPINE = 기본 방향(**CONFIRMED**, STEP 2-C 지시). 그레이박스에서 A SOLID / B OPEN 비교 → **B OPEN SPINE 추천**(`CODEX_COMPARISON.md`): 열린 이중 나선 + 금빛 코어 + 독립 석판 + 아래→위 에너지. 최종 형태·모델링은 미확정 | **B 추천 · 최종 형태 PENDING (사용자 승인)** |
| 세계 규칙 R1–R6 | 빛=시간의 기록, 빛으로만 깨어나는 기록, 이음새 에너지, CODEX 수렴, 깎고 끼워 넣는 건축 (`WORLD_BUILDING.md §2`) | PROPOSED |
| 장면 구성 | RIM → I IRON → II CARVED → III DEEP → IV INDEX → ASCENT/ARCHIVE, 챔버(넓음)–목(좁음) 리듬, 깊이 ~1.1km | PROPOSED |
| 미선정 콘셉트 | C. PERIHELION, B의 나머지 요소 | 보관(사용 안 함) |

### 3.2 아트 디렉션
| 항목 | 값 | 상태 |
|---|---|---|
| Style Anchor 이미지 | — | PENDING (STEP 2-B Phase B) |
| 아트 디렉션 수정 (STEP 2-C) | 로마식 아치·콜로세움 인상 제거(직사각형·챔퍼 개구부), 크레인 단순화·모든 기계는 기능형, **청록은 깊은 층 광물에만**, 금빛 중심 조명, 1인칭(등불 든 3인칭 인물 없음, 작은 스케일 인물은 허용) | **CONFIRMED (사용자, 2026-12-03)** |
| 어둠 평가 기준 | 양이 아닌 판독성 6항목 + 뭉개진 검정·밝기 손실 별도 지표 (`LIGHTING_DESIGN.md §2`) | **CONFIRMED (사용자, 2026-12-03)** |
| 컬러 시스템 | 토큰 `ART_DIRECTION.md §2` — 무채 세계 + 빛의 색(Seeker 3800K·기록 금·Skyfall 청회) + 희소 액센트 청록 `#7FE6D6`. 빨강·마젠타·보라 금지 | PROPOSED |
| 재질 시스템 | M01–M07 명세 + 공통 Strata Material Stack(`MATERIAL_SYSTEM.md`) — Higgsfield 메시는 원 텍스처 대신 공통 재질 적용 | PROPOSED |
| 서체 | 추천 안 A: Cormorant Garamond / Inter / IBM Plex Mono (OFL) — 대안 B·C (`ART_DIRECTION.md §3`) | PENDING (사용자 선택) |
| 조명 기준 | 어둠 50–70%, 발광 ≤5%, 주인공 빛 1개, 베이크/실시간 분리 (`LIGHTING_DESIGN.md`) | PROPOSED |
| Visual DNA | `VISUAL_DNA.md` 고정 기준 + 체크리스트 | PROPOSED → Style Anchor 승인 시 CONFIRMED |
| **사이트 기본 언어** | **English** (설계 문서는 한국어 유지) | **CONFIRMED** |
| 고정 프롬프트 블록 | Master v1 / Avoidance v1 (`HIGGSFIELD_CONCEPT_PROMPTS.md`) | PROPOSED (Phase A 결과로 v2 갱신 가능) |

### 3.3 인터랙션
| 항목 | 값 | 상태 |
|---|---|---|
| 입력 | Scroll + Mouse + Click | CONFIRMED |
| 마우스 = 조명 | Seeker Light (`INTERACTION_DESIGN.md §3`) | CONFIRMED (방향) / PROPOSED (세부) |
| 클릭 = 접근·세부 탐색 | 카메라 포커스 + 정보 탐색 + 복귀 | CONFIRMED (방향) / PROPOSED (세부) |
| 카메라 합성 모델 | base(p) ⊕ focus blend ⊕ pointer offset | PROPOSED |
| 상태머신 | IDLE / SCROLL_NAV / SCENE_TRANSITION / HOVER / FOCUS_ENTERING / FOCUS / FOCUS_EXITING | PROPOSED |
| 포커스 중 스크롤 | 누적 임계 초과 시 복귀 | PROPOSED |
| 스크롤 스냅 | — | PENDING (STEP 4 사용자 테스트) |
| 모바일 조명 대체 | 그레이박스 비교 결과: **길게 누르기(350 ms) 후 드래그 = 조명**, 빠른 스와이프 = 스크롤(기본) + **Explore light 모드**(모든 드래그 = 조명, 이동은 장면 버튼) + 3초 유휴 시 자동 스윕. 자이로는 미구현 | PROPOSED (헤드리스 터치 테스트 통과, 실기기 미검증) |
| 스토리보드 | S1 0–15 / S2 15–35 / S3 35–55 / S4 55–75 / S5 75–95 / S6 95–100% (`STORYBOARD.md`) | 구간 **CONFIRMED** · 장면 내 구도 PROPOSED |
| 카메라 규칙 | 위치 = centripetal Catmull-Rom(키 간격으로 속도 조절), **시선 = yaw/pitch 보간(roll 0, pitch ±82°)** — 목표점 스플라인·쿼터니언 보간은 급회전·롤 뒤집힘으로 폐기. 1%당 시선 회전 ≤30°, 충돌 0, 벽 여유 ≥1.5 m (`CAMERA_TIMELINE.md`) | PROPOSED (측정 통과) |
| 정지 후 규칙 | 기록 앞 정지 후에는 몸을 돌리지 않고 **같은 방위를 유지한 채 고개를 숙여** 다음 구간으로 | PROPOSED |
| 카메라 단일 제어 | CameraRig만 카메라에 씀: base(p) → focus blend(FSM 가중치) → pointer(±2.5° yaw, ±1.5° pitch) → damping | PROPOSED (구현·검증) |
| Seeker 구현 | 실제 SpotLight(5000 cd, 24 m 기준 근거리 보정, 70 m, 22°/포커스 14°, penumbra 0.7), 기록 노출은 cone·거리·면 방향으로 계산, 잔광 약 1.7 s, 발광은 기록 자체에만(표면 조명 흉내 금지), 볼류메트릭 없음 | PROPOSED (그레이박스 수치) |
| 엔딩 | 7단계, 전부 스크롤 위치의 순수 함수 → 역스크롤이 정확히 되감음. "깨운 기록 수"만 세션 유지 (`STORYBOARD.md`) | PROPOSED (검증) |

### 3.4 사운드
| 항목 | 값 | 상태 |
|---|---|---|
| 사운드 포함 | 깊이 환경음 · 구조물 저주파 진동음 · 오브젝트 활성화음 · 장면 전환음 | **CONFIRMED** |
| 활성화 | 사용자 입력(클릭/탭/키) 이후에만 | **CONFIRMED** |
| 음소거 | 상시 토글, 상태 저장 | **CONFIRMED** |
| 구현·소스·예산 | `SOUND_DESIGN.md` | PROPOSED |

### 3.5 렌더링·기술
| 항목 | 값 | 상태 |
|---|---|---|
| 렌더 방식 | 실시간 중심 하이브리드: 정적 공간 = 베이크 조명, 사용자 반응 = 실시간 조명(Seeker Light) | PROPOSED (STEP 1 설계 방향 승인됨) |
| 스택 | React + TS + Vite + three.js + R3F + Drei(선택) + GSAP core + Lenis + GLSL + pmndrs postprocessing + zustand + Web Audio | PROPOSED (설계 방향 승인됨) |
| 그래픽 API | WebGL2 (WebGPU는 이후 실험) | PROPOSED |
| 톤매핑 | AgX vs ACES | PENDING (STEP 3 프레임 비교) |
| 압축 | Meshopt + KTX2 | PROPOSED |
| **Blender 환경** | **CPU 기반 헤드리스 Blender = 기본 3D 에셋 제작·수정 환경** (절차적 모델링·지오메트리 최적화·UV·PBR 재질·라이트맵/텍스처 베이크·GLB 익스포트·에셋 검증) | **CONFIRMED** |
| 벤치마크 해석 | 1.5만 삼각형 테스트 결과를 실제 장면에 일반화하지 않는다. 복잡한 장면은 단계별 테스트로 처리 시간·메모리 측정 | **CONFIRMED** |
| 유료 GPU 대여 (Blender Studio) | **현재 미승인** | **CONFIRMED** |
| 검증 해상도 | 1440×900, 390×844 | PROPOSED |

### 3.6 에셋·예산
| 항목 | 값 | 상태 |
|---|---|---|
| 전체 에셋 예산 | **최대 400 크레딧 하드 리밋 (STEP 2–5 전체)**. 다 쓸 필요 없음. 이전 850 계획 폐기 | **CONFIRMED** |
| **확정 배분** | **A 30 / B 55 / C 120 / D 0 / E 140 / Reserve 55 = 400** (배분 승인일 뿐 생성 승인 아님) | **CONFIRMED (2026-12-02)** |
| 예상 사용 | 약 180–300 (`ASSET_BUDGET_PLAN.md §4`) | PROPOSED |
| 현재 유료 생성 승인 | 이미지·3D 모두 **미승인** | **CONFIRMED** |
| 집행 방식 | Phase A → B → C → D → E, 모든 유료 생성 전 사전 보고·승인 | **CONFIRMED** |
| 에셋 제작 방식 분류 | `ASSET_SOURCING_MATRIX.md` (절차적·Blender·CC0·Higgsfield) | PROPOSED |
| 3D 생성 전략 | 형상(geometry) 우선 생성 + 공용 PBR 재질 (`MODEL_EVALUATION_PLAN.md`) | PROPOSED |
| Higgsfield 3D | 적극 검토. 품질 충분 시 적극 활용, 부족 시 대안 제안 (`MODEL_EVALUATION_PLAN.md`) | **CONFIRMED (방침)** |
| 외부 유료 에셋 | 기본 0원 | PROPOSED |

### 3.7 레퍼런스 관리
| 항목 | 값 | 상태 |
|---|---|---|
| 레퍼런스 영상·추출 프레임 | 내부 분석용만. 저장소 `/private/`(gitignore), 배포본 미포함 | **CONFIRMED** |
| 저장소 공개 여부 | **웹사이트 완성까지 Public 유지, 완성 후 비공개 전환** — 비공개 전환은 다음 단계의 필수 조건이 아님 | **CONFIRMED (사용자, 2026-12-03)** |
| 업로드 금지 | 제3자 레퍼런스 영상·이미지, API Key, 인증 정보. 새 에셋은 공개·사용 권한 확인 후에만 포함(현재 Higgsfield 콘셉트 이미지는 미포함, gitignore). 이전 커밋 레퍼런스 이미지 문제는 별도 관리 항목 | **CONFIRMED** |
| 금지 작업 | 저장소 삭제·강제 푸시·커밋 이력 변경 **미승인** | **CONFIRMED** |
| 되돌리기 어려운 작업 | 저장소 삭제·추가 이력 강제 변경은 사용자 승인 없이 수행하지 않음 | **CONFIRMED** |
| 최종 웹사이트 | 제3자 레퍼런스 콘텐츠를 실제 에셋으로 사용하지 않음 | **CONFIRMED** |

### 3.8 STEP 2 진행 구조
| 하위 단계 | 내용 | 크레딧 Phase | 상태 |
|---|---|---|---|
| 2-A | World-Building & Art Direction (`STEP_2A_PLAN.md`, 결과 `STEP_2A_REPORT.md`) | 없음(설계만) | **설계 완료 · 사용자 검토 대기** |
| 2-B | Concept Image & Keyframe Production — **Phase A 12장 생성·검토 완료 (12cr)**, 결과 `STEP_2B_REPORT.md`. 정제·Phase B 키프레임은 별도 승인 | A + B | 1차 완료 · 사용자 확인 대기 |
| 2-C | Storyboard, Camera Choreography & Graybox Prototype — `prototype/graybox/`, 결과 `STEP_2C_REPORT.md`, 미리보기 비공개 Artifact (0cr) | — | **완료 · 사용자 검토 대기** |
| 2-D | Core 3D Asset Generation & Validation | C + D | CONFIRMED (구조) |

각 하위 단계는 결과 검토·승인 후 다음 단계로. Phase E·Reserve는 STEP 2–5 전체에서 필요 시 승인 사용.

## 4. 디자인 토큰 (STEP 2에서 채움)
```css
/* PROPOSED (STEP 2-A) — STEP 2-B Style Anchor 승인 시 CONFIRMED. 전체 토큰: ART_DIRECTION.md §2 */
:root {
  --bg-abyss: #07080A;  --bg-basalt: #111316;  --bg-slate: #1B1E22;
  --stone-ash: #4A4844; --stone-lime: #8E877C; --stone-sand: #7A6550;
  --metal-bronze: #8A6B44; --metal-verdigris: #4E6B60; --metal-alloy: #B4B6B8;
  --light-sky: #9FB2C4; --light-dormant: #C98B4A; --light-record: #E8B872; --light-seeker: #FFE2BE;
  --accent-lumen: #7FE6D6;
  --text-bone: #E9E4DA; --text-dust: #A39C90; --text-faint: #6B665E;
  --f-display: "Cormorant Garamond", serif;  --f-body: "Inter", sans-serif;  --f-data: "IBM Plex Mono", monospace;
  --ease-enter: cubic-bezier(.16,1,.3,1);   /* PROPOSED */
  --ease-exit:  cubic-bezier(.7,0,.84,0);   /* PROPOSED */
}
```

## 5. 미확인 기술 문제 (결정 사항과 구분)
| # | 문제 | 확인 시점 |
|---|---|---|
| U1 | Higgsfield 3D 생성 모델의 실제 품질(토폴로지·UV·PBR·스케일) | STEP 2 Phase C–D |
| U2 | 실제 챔버 규모 씬의 CPU 베이크 시간(현재는 1.5만 삼각형 테스트만 실측) | STEP 2 Phase D 또는 STEP 3 |
| U3 | Higgsfield 3D Jutsu 실사용 가능성(무료, 단 생성 메시 임포트 불가) | STEP 2 (선택) |
| U4 | 크레딧 ↔ 원화/달러 환산율 | 사용자 확인 또는 STEP 2 |
| U5 | 참조 이미지 첨부 시 실제 생성 비용(현재 견적은 참조 없이 산출) | Phase A 견적 시 |
| U6 | 업스케일 비용 | 필요 시 |
| U7 | Higgsfield 생성물(이미지·3D·오디오)·Epidemic Sound 효과음의 웹 공개 이용 조건 — **Higgsfield 일반 약관은 확인**(소유권 주장 없음·상업 이용 제한 없음, 단 고유성 미보장·학습 라이선스, `STEP_2C_REPORT.md §6`). 개별 모델 제공사 조건·Epidemic Sound는 미확인. **약관 확인 ≠ 공개 업로드 승인** | 업로드 전 사용자 승인 |
| U8 | Mirelo SFX 모델의 일반 사용 가능 여부("Game pipeline only" 표기) | 사운드 제작 전 |
| U9 | KTX2 인코더(toktx/basisu) 컨테이너 설치 가능 여부 | STEP 3 |
| U10 | 볼류메트릭 라이트 샤프트 + 실시간 Seeker Light 동시 사용 시 모바일 성능 | STEP 3 실측 |
| U11 | 이전 커밋 이미지가 raw URL로 공개 접근 가능 — 비공개 전환 / GitHub 지원 요청 / 저장소 재생성 중 선택 | 사용자 결정 |
| U12 | 컨테이너 세션마다 Blender 재설치 자동화(환경 설정 스크립트) | 사용자 승인 시 |
| U13 | 복잡한 실제 장면(챔버·전체 갱도)의 Blender CPU 처리 시간·메모리 | STEP 2-D / STEP 3 단계별 측정 |
| U14 | 형상 전용 3D 생성 결과에 공용 재질을 입혔을 때의 품질 | STEP 2-D |
| U15 | 그레이박스·최종 장면의 실제 GPU 프레임 시간(데스크톱·모바일). 클라우드는 SwiftShader 소프트웨어 렌더링이라 측정 불가 | STEP 3 실기기 |
| U16 | iOS Safari·Android Chrome 실기기 터치(길게 누르기 조명 vs 스크롤, 주소창 높이 변화) | STEP 3 실기기 |

## 6. Change Log
| 날짜 | 변경 | 근거 |
|---|---|---|
| 2026-12-02 | 문서 생성, STEP 1 결정 사항 기록 | STEP 1 |
| 2026-12-03 | **STEP 2-D**: Scene and camera direction fixed (`SCENE_DIRECTION_2D.md`: one silhouette per scene, vertical descent ≤ 25%). B-1 keyframes 7 images (12.5 cr, total 24.5/400). Free S3 record module asset test running (`prototype/asset-test`). Asset plan, OPEN SPINE strategy, S3 vertical slice plan (`STEP_2D_REPORT.md`, `ASSET_PLAN_2D.md`) | User STEP 2-D instruction |
| 2026-12-03 | **STEP 2-C**: 스토리보드·카메라 타임라인·실행 가능한 그레이박스(SPINE A/B 포함), 아트 디렉션 수정·어둠 기준 확정 기록, B OPEN SPINE 추천, 모바일 조명 방식, Phase B 키프레임 계획(생성 0, 크레딧 0) | 사용자 STEP 02-C 지시 |
| 2026-12-03 | **STEP 2-B**: Phase A 콘셉트 12장 생성(12cr, 누적 12/400), 평가·CODEX 비교, 저장소 Public 유지 결정 기록, 프롬프트 v2·어둠 기준 재정의 제안 | 사용자 STEP 02-B 지시 |
| 2026-12-02 | **STEP 2-A**: 세계관·공간·조명·재질·아트 디렉션·Visual DNA·콘셉트 프롬프트 설계 | 사용자 STEP 02-A 지시 |
| 2026-12-02 | **예산 850 → 400cr 하드 리밋**, Phase 초기 배분, 품질 우선 비용 최적화 원칙(P18), CPU Blender 기본 환경 승인, GPU 대여 미승인, STEP 2를 2-A~2-D로 분리, 레퍼런스 잔존 이슈 재확인 | 사용자 STEP 01 Final Approval & Asset Budget Revision |
| 2026-12-02 | 세계관 STRATA + Seeker Light 확정, 850cr 잠정 상한 + Phase A–E 승인 절차, 영어 기본 언어, 사운드 포함, 레퍼런스 내부 전용 정책, Blender 환경 추천안 추가 | 사용자 STEP 01 Final Decisions |
