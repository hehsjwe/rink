# DESIGN BIBLE

> 프로젝트의 **단일 기준 문서**. 모든 디자인·기술 결정은 여기에 기록되고, 다른 문서와 충돌하면 이 문서가 우선한다.
> 상태 표기: **CONFIRMED** (사용자 확정) · **PROPOSED** (전문가 제안, 미승인) · **PENDING** (결정/확인 필요)
> 최종 갱신: 2026-12-02 (STEP 1 Final Approval & Asset Budget Revision 반영). 변경 시 하단 Change Log에 날짜와 근거를 남긴다.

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
| 세부 색상·재질·구조물 형태·공간 구성 | `CREATIVE_CONCEPTS.md`의 STRATA 안은 출발점일 뿐 | **PENDING (STEP 2 시각 검증으로 확정)** |
| 시그니처 오브젝트 CODEX, 코어 샘플 클릭 | 제안 유지 | PROPOSED (STEP 2 검증) |
| 미선정 콘셉트 | C. PERIHELION, B의 나머지 요소 | 보관(사용 안 함) |

### 3.2 아트 디렉션
| 항목 | 값 | 상태 |
|---|---|---|
| Style Anchor 이미지 | — | PENDING (STEP 2 Phase B) |
| 챕터별 팔레트 | `CREATIVE_CONCEPTS.md` STRATA 표(초안) | PROPOSED → STEP 2 확정 |
| 재질 칩 | — | PENDING (STEP 2) |
| 서체 | OFL 영문 서체(디스플레이/본문/HUD)에서 선정 | PENDING (STEP 2) |
| **사이트 기본 언어** | **English** (설계 문서는 한국어 유지) | **CONFIRMED** |
| 고정 프롬프트 블록 | `HIGGSFIELD_PIPELINE.md §3.1` | PROPOSED → Phase B 확정 |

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
| 모바일 조명 대체 | 터치 드래그로 빛 이동 + 유휴 시 자동 스윕 + 자이로 옵트인 | PROPOSED |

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
| 사용자 초기 배분 | A 30 / B 70 / C 120 / D 0(무료 도구) / E 140 / Reserve 40 | **CONFIRMED (초기 기준)** |
| 제안 재배분 | A 30 / **B 55** / C 120 / D 0 / E 140 / **Reserve 55** — 예상 사용 약 180–300 (`ASSET_BUDGET_PLAN.md §4`) | PROPOSED |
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
| 저장소 상태 (2026-12-02 재확인) | 저장소 `hehsjwe/rink`는 **공개(public)**. 브랜치 이력에서는 프레임 시트 제거 완료. **그러나 이전 커밋 `9858899`의 이미지 4장은 API와 raw URL(HTTP 200)로 여전히 공개 접근 가능** | 잔여 이슈 — 해결 방법 사용자 결정 대기 |
| 우선 검토안 | 저장소 **비공개 전환** → 이후 필요 시 GitHub 지원팀에 이전 커밋 객체·캐시 삭제 요청 (`REFERENCE_CONTENT_STATUS.md`) | PROPOSED |
| 되돌리기 어려운 작업 | 저장소 삭제·추가 이력 강제 변경은 사용자 승인 없이 수행하지 않음 | **CONFIRMED** |
| 최종 웹사이트 | 제3자 레퍼런스 콘텐츠를 실제 에셋으로 사용하지 않음 | **CONFIRMED** |

### 3.8 STEP 2 진행 구조
| 하위 단계 | 내용 | 크레딧 Phase | 상태 |
|---|---|---|---|
| 2-A | World-Building & Art Direction (`STEP_2A_PLAN.md`) | A | **CONFIRMED (구조)** / 계획 PROPOSED |
| 2-B | Concept Image & Keyframe Production | B | CONFIRMED (구조) |
| 2-C | Storyboard, Camera Choreography & Motion Design (three.js/Blender로 카메라 테스트, 0cr) | — | CONFIRMED (구조) |
| 2-D | Core 3D Asset Generation & Validation | C + D | CONFIRMED (구조) |

각 하위 단계는 결과 검토·승인 후 다음 단계로. Phase E·Reserve는 STEP 2–5 전체에서 필요 시 승인 사용.

## 4. 디자인 토큰 (STEP 2에서 채움)
```css
/* PENDING — STEP 2 Phase B에서 Style Anchor 확정 후 작성 */
:root {
  --c-base: ;  --c-mid: ;  --c-light: ;  --c-accent: ;  --c-text: ;
  --f-display: ;  --f-body: ;  --f-hud: ;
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
| U7 | Higgsfield 생성물(이미지·3D·오디오)·Epidemic Sound 효과음의 웹 공개 이용 조건 | STEP 2 |
| U8 | Mirelo SFX 모델의 일반 사용 가능 여부("Game pipeline only" 표기) | 사운드 제작 전 |
| U9 | KTX2 인코더(toktx/basisu) 컨테이너 설치 가능 여부 | STEP 3 |
| U10 | 볼류메트릭 라이트 샤프트 + 실시간 Seeker Light 동시 사용 시 모바일 성능 | STEP 3 실측 |
| U11 | 이전 커밋 이미지가 raw URL로 공개 접근 가능 — 비공개 전환 / GitHub 지원 요청 / 저장소 재생성 중 선택 | 사용자 결정 |
| U12 | 컨테이너 세션마다 Blender 재설치 자동화(환경 설정 스크립트) | 사용자 승인 시 |
| U13 | 복잡한 실제 장면(챔버·전체 갱도)의 Blender CPU 처리 시간·메모리 | STEP 2-D / STEP 3 단계별 측정 |
| U14 | 형상 전용 3D 생성 결과에 공용 재질을 입혔을 때의 품질 | STEP 2-D |

## 6. Change Log
| 날짜 | 변경 | 근거 |
|---|---|---|
| 2026-12-02 | 문서 생성, STEP 1 결정 사항 기록 | STEP 1 |
| 2026-12-02 | **예산 850 → 400cr 하드 리밋**, Phase 초기 배분, 품질 우선 비용 최적화 원칙(P18), CPU Blender 기본 환경 승인, GPU 대여 미승인, STEP 2를 2-A~2-D로 분리, 레퍼런스 잔존 이슈 재확인 | 사용자 STEP 01 Final Approval & Asset Budget Revision |
| 2026-12-02 | 세계관 STRATA + Seeker Light 확정, 850cr 잠정 상한 + Phase A–E 승인 절차, 영어 기본 언어, 사운드 포함, 레퍼런스 내부 전용 정책, Blender 환경 추천안 추가 | 사용자 STEP 01 Final Decisions |
