# DESIGN BIBLE

> 프로젝트의 **단일 기준 문서**. 모든 디자인·기술 결정은 여기에 기록되고, 다른 문서와 충돌하면 이 문서가 우선한다.
> 상태 표기: **CONFIRMED** (사용자 확정) · **PROPOSED** (전문가 제안, 미승인) · **PENDING** (결정/확인 필요)
> 변경 시 하단 Change Log에 날짜와 근거를 남긴다.

---

## 1. 불변 원칙 (Production Principles)

| # | 원칙 | 상태 |
|---|---|---|
| P1 | **시각적 완성도 우선**, 단 사용성·안정성은 포기하지 않는다 | CONFIRMED |
| P2 | 레퍼런스는 **원리만** 계승한다. 색·형태·메타포·서체를 복제하지 않는다 | CONFIRMED |
| P3 | 사용자가 조작하는 것은 **실시간 3D**. 영상으로 인터랙션을 대체하지 않는다 | CONFIRMED |
| P4 | 하나의 세계, 하나의 메타포를 끝까지 유지한다. 모든 오브젝트는 세계 규칙에서 나온다 | PROPOSED |
| P5 | **단일 색온도/색상 + 희소한 보색**. 보색은 의미 있는 것(상호작용·클라이맥스)에만 | PROPOSED |
| P6 | 모든 프레임에 전경·중경·원경과 **3개 이상의 깊이 단서** | PROPOSED |
| P7 | 모든 장면에 **인간 스케일 기준물** | PROPOSED |
| P8 | 디테일은 3개 주파수(큰 형태/중간 분할/미세 표면)로 존재한다 | PROPOSED |
| P9 | 광원은 세계 안에 존재한다(diegetic). 발광 면적은 프레임의 5% 이하 | PROPOSED |
| P10 | 카메라는 연속적이다. 컷 대신 공간적 전환 | PROPOSED |
| P11 | 메인 상태는 scroll progress의 순수 함수(역방향 대칭) | PROPOSED |
| P12 | 장식용 인터랙션 금지. 호버·클릭은 의미를 가진다 | CONFIRMED (요구사항) |
| P13 | 임시 모델은 `PLACEHOLDER`로 표시하며 최종이라 주장하지 않는다 | CONFIRMED (요구사항) |
| P14 | 측정하지 않은 성능·기능을 보고하지 않는다 | CONFIRMED (요구사항) |
| P15 | Higgsfield 크레딧은 배치별 견적 → 사용자 승인 후에만 사용 | CONFIRMED |

## 2. 금지 목록 (Anti-patterns)
기본 도형 몇 개로 된 데모 · 네온 사이버펑크 템플릿 · 블룸/파티클로 디테일 가리기 · 저해상도 반복 텍스처 · OrbitControls식 원점 공전 · 선형 보간 카메라 · 장면마다 다른 재질 언어 · 의미 없는 복잡한 UI · 작동하지 않는 버튼 · 영상 재생을 인터랙티브 3D라고 주장하기.

## 3. 결정 기록

### 3.1 세계관
| 항목 | 내용 | 상태 |
|---|---|---|
| 후보 | A. STRATA / B. HADAL CHOIR / C. PERIHELION | PROPOSED |
| 추천 | A. STRATA (2순위 C) | PROPOSED |
| 최종 선택 | — | **PENDING (사용자)** |
| 혼합 옵션 | STRATA + "커서 = 빛" 인터랙션 | PENDING |

### 3.2 아트 디렉션 (세계관 확정 후 작성)
| 항목 | 값 | 상태 |
|---|---|---|
| Style Anchor 이미지 | — | PENDING (STEP 2) |
| 챕터별 팔레트 | `CREATIVE_CONCEPTS.md` 해당 콘셉트 표 | PROPOSED |
| 재질 칩 | — | PENDING (STEP 2) |
| 디스플레이/본문/HUD 서체 | OFL 서체에서 선정 | PENDING |
| UI 언어 | — | PENDING (한/영) |
| 고정 프롬프트 블록 | `HIGGSFIELD_PIPELINE.md §3.1` | PROPOSED |

### 3.3 인터랙션
| 항목 | 값 | 상태 |
|---|---|---|
| 입력 | Scroll + Mouse + Click | CONFIRMED |
| 카메라 합성 모델 | base(p) ⊕ focus blend ⊕ pointer offset | PROPOSED |
| 상태머신 | IDLE / SCROLL_NAV / SCENE_TRANSITION / HOVER / FOCUS_ENTERING / FOCUS / FOCUS_EXITING | PROPOSED |
| 포커스 중 스크롤 | 누적 임계 초과 시 복귀 | PROPOSED |
| 스크롤 스냅 | — | PENDING (STEP 4 사용자 테스트) |
| 모바일 포인터 대체 | 자동 숨쉬기 기본 + 자이로 옵트인 | PROPOSED |
| 사운드 | — | PENDING (범위 포함 여부) |

### 3.4 렌더링·기술
| 항목 | 값 | 상태 |
|---|---|---|
| 렌더 방식 | 실시간 중심 하이브리드(베이크 조명 + 원경 카드) | PROPOSED |
| 스택 | React + TS + Vite + three.js + R3F + Drei(선택) + GSAP core + Lenis + GLSL + pmndrs postprocessing + zustand | PROPOSED |
| ScrollTrigger | 메인 진행에 미사용 | PROPOSED |
| 그래픽 API | WebGL2 (WebGPU는 이후 실험) | PROPOSED |
| 톤매핑 | AgX vs ACES | PENDING (STEP 3 프레임 비교) |
| 압축 | Meshopt + KTX2 | PROPOSED |
| Blender 실행 환경 | — | **PENDING (사용자 PC / Higgsfield 씬 빌더 / 기타)** |
| 검증 해상도 | 1440×900, 390×844 | PROPOSED |

### 3.5 에셋·예산
| 항목 | 값 | 상태 |
|---|---|---|
| 제작안 | A 최소 ≈70cr / B 균형 ≈850cr / C 최고 ≈2,055cr | PROPOSED |
| 추천 | B | PROPOSED |
| 선택 | — | **PENDING (사용자)** |
| 외부 유료 에셋 | 기본 0원 | PROPOSED |

## 4. 디자인 토큰 (세계관 확정 후 채움)
```css
/* PENDING — STEP 2에서 Style Anchor 확정 후 작성 */
:root {
  --c-base: ;  --c-mid: ;  --c-light: ;  --c-accent: ;  --c-text: ;
  --f-display: ;  --f-body: ;  --f-hud: ;
  --ease-enter: cubic-bezier(.16,1,.3,1);   /* PROPOSED */
  --ease-exit:  cubic-bezier(.7,0,.84,0);   /* PROPOSED */
}
```

## 5. Change Log
| 날짜 | 변경 | 근거 |
|---|---|---|
| 2026-12-02 | 문서 생성, STEP 1 결정 사항 기록 | STEP 1 |
