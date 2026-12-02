# TECH ARCHITECTURE

> 상태: 설계 방향 **승인됨**(2026-12-02), 세부는 **PROPOSED**. 개발 환경 Claude Code는 **CONFIRMED**. 실제 코드는 STEP 3부터 작성.
> 2026-12-02 추가: Audio System(사운드 포함 CONFIRMED), Seeker Light 모듈, Blender 스크립트 파이프라인(`BLENDER_ENVIRONMENT.md`).

## 1. 기술 스택 평가

| 기술 | 결정 | 역할 | 선정/제외 이유 |
|---|---|---|---|
| **TypeScript** | ✅ 채택 | 전 영역 | 상태머신·타임라인 데이터의 타입 안정성 |
| **Vite** | ✅ 채택 | 번들러/개발서버 | 빠른 HMR, GLSL import 플러그인(vite-plugin-glsl), 코드 스플리팅 |
| **React** | ✅ 채택 | DOM UI + 씬 구성 | R3F 사용을 위해. DOM UI(패널·내비) 관리에 적합 |
| **Three.js** | ✅ 채택 | 렌더 엔진 | 생태계·문서·로더(KTX2/Draco/Meshopt) 최상 |
| **React Three Fiber** | ✅ 채택 | three.js 선언적 씬 그래프 | Canvas 1개 유지 + 컴포넌트 단위 씬 분리. **단, 프레임 루프의 핵심 로직(카메라·타임라인)은 React 상태 밖의 순수 TS 모듈로** 둬서 리렌더를 피한다 |
| **Drei** | ✅ 선택적 | 헬퍼 | `useGLTF`, `useKTX2`, `PerformanceMonitor`, `AdaptiveDpr`, `Bvh`, `Preload` 등만 사용. 무거운 범용 컴포넌트 남용 금지 |
| **GSAP (core)** | ✅ 채택 | 포커스 트윈, 일회성 연출, DOM 텍스트 애니메이션 | 이징 품질·타임라인 제어. (라이선스: GSAP은 현재 무료 배포 — 사용 시점에 라이선스 문구 재확인 PENDING) |
| **ScrollTrigger** | ⚠️ 보류 | — | 메인 진행은 자체 ScrollController(Lenis→progress)가 담당. ScrollTrigger까지 쓰면 진실의 원천이 2개가 됨. DOM 전용 효과에 필요할 때만 도입 |
| **Lenis** | ✅ 채택(데스크톱) | 스무스 스크롤 | 네이티브 스크롤 위치를 유지해 접근성·딥링크 보존. 모바일 터치에서는 비활성(네이티브 관성) |
| **GLSL / Custom Shaders** | ✅ 채택 | 지층·발광·라이트 샤프트·입자·전환 | 품질 차별화의 핵심. `onBeforeCompile` 또는 CustomShaderMaterial로 PBR 확장 |
| **postprocessing (pmndrs)** + @react-three/postprocessing | ✅ 채택 | 후처리 | 효과 병합(EffectPass)으로 패스 수 최소화. N8AO 포함 |
| **zustand** | ✅ 채택(추가 제안) | 전역 UI/상태 스토어 | 프레임 루프에서 `getState()`로 리렌더 없이 읽기 가능 |
| **Blender** | ✅ 채택 | 핵심 모델·AI 메시 정리·라이트맵/AO 베이크·glTF 익스포트 | 실시간에서 불가능한 GI 품질 확보. **이 컨테이너에서 CPU 헤드리스 Blender 5.3 실행·베이크 실측 확인** — 추천안은 `BLENDER_ENVIRONMENT.md` (PROPOSED) |
| **Web Audio API** (+ three.js AudioListener/PositionalAudio) | ✅ 채택 | 환경음·드론 합성·효과음 | 추가 라이브러리 없이 필터·잔향·위치화·절차적 합성 가능. Howler/Tone.js는 필요 시에만 |
| **gltf-transform CLI** | ✅ 채택(추가 제안) | Meshopt/Draco 압축, KTX2 변환, 정리 | 빌드 파이프라인 자동화 |
| **Higgsfield MCP** | ✅ 채택 | 콘셉트·키비주얼·원경·대체 이미지·AI 3D 초안 | `HIGGSFIELD_PIPELINE.md` |
| **Playwright** | ✅ 채택 | 시각 회귀·대표 프레임 캡처·성능 측정 | 이 환경에 Chromium + Playwright 설치되어 있음(확인됨) |
| detect-gpu | ✅ 제안 | 초기 품질 프로파일 추정 | 이후 런타임 FPS로 보정 |
| XState | ❌ 제외 | — | 상태 수가 적어 자체 리듀서형 FSM으로 충분. 복잡해지면 재검토 |
| Theatre.js | ❌ 보류 | 카메라 경로 저작 도구 | 시각적 편집은 매력적이나 의존성·학습비용. 경로는 Blender에서 커브로 저작→JSON 익스포트 방식 우선. STEP 3에서 필요성 재평가 |

## 2. 시스템 책임 분리

| 시스템 | 책임 | 하지 않는 것 |
|---|---|---|
| **Application Layer** (`app/`) | 부팅, 기능 감지, 품질 프로파일 결정, 라우팅/딥링크, 에러 바운더리 | 렌더링 로직 |
| **Scene Manager** (`engine/SceneManager`) | 챕터별 씬 그룹 활성/비활성, 에셋 프리로드 지시, 가시성 범위 관리 | 카메라 제어 |
| **WebGL Renderer** (`engine/Renderer`) | 단일 Canvas/Renderer 생성, DPR, 톤매핑, 컨텍스트 손실 복구 | 씬 내용 |
| **Camera Controller** (`engine/camera/CameraRig`) | 최종 포즈 합성(§1 of INTERACTION_DESIGN) + 스프링 | 입력 직접 처리 |
| **Scroll Controller** (`engine/input/ScrollController`) | Lenis 관리, rawProgress→p 리매핑, 잠금/해제, 저장/복원 | 카메라 직접 조작 |
| **Pointer Controller** (`engine/input/PointerController`) | 정규화 포인터, 스무딩, 자이로, 레이 생성 | 레이캐스트 결과 해석 |
| **Raycasting & Picking** (`engine/picking/Picker`) | 프록시 BVH 대상 레이캐스트(스로틀), 히트 결과 → 이벤트 | 상태 전이 |
| **Interaction State Manager** (`engine/state/InteractionFSM`) | 상태 전이 규칙, 입력 허용 표, 큐잉 | 렌더링 |
| **Animation Timeline** (`engine/timeline/`) | 챕터·키 데이터(JSON) → `p`에서 값 샘플링(카메라·조명·오브젝트 파라미터) | 시간 기반 루프 애니메이션 |
| **Lighting System** (`engine/lighting/`) | 챕터별 라이트 리그 보간, 라이트맵 바인딩, 환경맵 | — |
| **Material & Shader System** (`engine/materials/`) | 공유 재질 레지스트리, 셰이더 청크, 유니폼(시간·포인터·p) 일괄 업데이트 | — |
| **Asset Loader** (`engine/assets/`) | 매니페스트 기반 단계적 로딩, KTX2/Meshopt 디코더 설정, 캐시, dispose | — |
| **Postprocessing Pipeline** (`engine/post/`) | 효과 체인을 품질 프로파일별로 구성 | — |
| **Seeker Light** (`engine/lighting/SeekerLight`) | 포인터 레이 → 프록시 충돌점 → 스프링 추종 SpotLight, Record Reveal 셰이더 유니폼(빛 위치·방향·원뿔) 공급, 상태별 강도 | 카메라 제어 |
| **Audio System** (`engine/audio/`) | 사용자 입력 후 컨텍스트 생성, 음소거, p 기반 환경음 크로스페이드, 드론 합성, FSM 이벤트 → 효과음 | 시각 상태 변경 |
| **HTML / DOM UI** (`ui/`) | 챕터 텍스트, 내비, 포커스 패널, 로딩, 대체 경험 | 3D 계산 |
| **Responsive Quality Controller** (`engine/quality/`) | 프로파일 선택, 런타임 FPS 감시 → 단계 하향/상향(히스테리시스) | — |
| **Error Handling** (`app/errors/`) | WebGL 미지원/컨텍스트 손실/로딩 실패 → 대체 경험 전환 | — |
| **Performance Monitoring** (`engine/debug/`) | `?debug` 시 FPS, 프레임타임 p95, draw calls, 삼각형, 텍스처 메모리 HUD | 프로덕션 기본 비활성 |

## 3. 권장 디렉터리 구조

```
rink/
├─ docs/                         # 설계 문서 (현재 단계)
├─ private/                      # ⛔ gitignore — 제3자 레퍼런스 등 내부 전용 (커밋·배포 금지)
├─ art/                          # 소스 아트 (git LFS 검토 — PENDING)
│  ├─ concepts/                  # Higgsfield 출력 (승인본만, 이용 조건 확인 후)
│  ├─ blender/
│  │  ├─ scripts/                # 헤드리스 Blender 파이프라인 (모델링·정리·UV2·베이크·익스포트)
│  │  └─ *.blend                 # 원본(용량 정책 PENDING)
│  └─ textures-src/
├─ public/
│  └─ assets/
│     ├─ models/                 # *.glb (meshopt)
│     ├─ textures/               # *.ktx2
│     ├─ lightmaps/
│     ├─ fallback/               # 정지 대체 이미지 (avif/webp)
│     ├─ audio/                  # *.webm(Opus) + *.m4a(AAC)
│     └─ manifest.json           # 챕터별 에셋 목록·우선순위
├─ src/
│  ├─ app/                       # 부팅, 기능 감지, 에러 바운더리, 라우팅
│  ├─ engine/
│  │  ├─ Renderer.ts
│  │  ├─ SceneManager.ts
│  │  ├─ loop.ts                 # 단일 rAF 업데이트 순서 정의
│  │  ├─ camera/  CameraRig.ts, spring.ts, focusPoses.ts
│  │  ├─ input/   ScrollController.ts, PointerController.ts
│  │  ├─ picking/ Picker.ts
│  │  ├─ state/   InteractionFSM.ts, store.ts (zustand)
│  │  ├─ timeline/ timeline.ts, remap.ts, data/chapters.json
│  │  ├─ lighting/ SeekerLight.ts, chapterRig.ts
│  │  ├─ audio/   AudioEngine.ts, AmbienceMixer.ts, DroneSynth.ts, SfxPlayer.ts
│  │  ├─ materials/ registry.ts, chunks/*.glsl
│  │  ├─ post/
│  │  ├─ assets/  loader.ts, manifest.ts, dispose.ts
│  │  ├─ quality/ profiles.ts, monitor.ts
│  │  └─ debug/
│  ├─ world/                     # 세계관 종속 (R3F 컴포넌트)
│  │  ├─ chapters/ Ch0Surface.tsx, Ch1..., Climax.tsx
│  │  ├─ objects/  Codex.tsx, CoreSample.tsx, ...
│  │  └─ procedural/ strataWall.ts, stairsKit.ts, particles.ts
│  ├─ ui/                        # DOM UI
│  ├─ styles/                    # 디자인 토큰 (CSS 변수)
│  └─ main.tsx
├─ tests/
│  ├─ visual/                    # Playwright 대표 프레임 캡처
│  └─ perf/
└─ scripts/                      # gltf-transform, ktx2 변환, 캡처 스크립트
```

**핵심 경계:** `engine/`은 세계관을 모른다(재사용 가능). `world/`만 세계관을 안다. → 콘셉트가 바뀌어도 엔진은 유지.

## 4. 프레임 루프 순서 (단일 rAF, R3F `useFrame` 우선순위로 고정)

```
1. Input      ScrollController.update(dt) → p
              PointerController.update(dt) → pointer
2. State      InteractionFSM.tick()
3. Timeline   sample(p) → camera base pose, chapter params
4. Camera     CameraRig.compose(base, focus, pointer) → spring → camera
5. Light      SeekerLight.update(pointer ray, state) → 유니폼(seekerPos/Dir/Cone)
5b. World     오브젝트 업데이트 (유니폼: time, p, seeker*)
5c. Audio     AudioSystem.update(p, state, seeker hits)  ※ 사용자 입력 후에만 활성
6. Quality    monitor.sample(dt)
7. Render     composer.render()
8. DOM        (React) 챕터 텍스트는 p 구독(throttled) 또는 CSS 변수로 직접 쓰기
```
- DOM 텍스트 애니메이션은 매 프레임 React 리렌더 대신 **CSS 변수(`--p`, `--chapter-t`)를 직접 갱신**해 처리.

## 5. 데이터 흐름

```
[wheel/touch] → ScrollController ──p──▶ Timeline ──basePose──▶ CameraRig ──▶ camera
[pointer]     → PointerController ─────────────────offset──────▶   ▲
                    │ ray                                          │ focusPose/weight
                    ▼                                              │
                 Picker ──hit──▶ InteractionFSM ──commands──▶ FocusController
                                        │
                                        └──state──▶ store(zustand) ──▶ DOM UI
```
- **진실의 원천:** 메인 진행 = `p` 하나. 인터랙션 = FSM 상태 하나. 카메라 = CameraRig 하나.
- DOM UI는 store를 구독만 하고 엔진에 명령은 FSM 이벤트로만 보낸다.

## 6. 주요 설계 결정

| 요구사항 | 해결 방식 |
|---|---|
| 스크롤·마우스 카메라 충돌 방지 | 합성 모델(베이스+포커스 블렌드+가산 오프셋), 카메라 쓰기 주체 1개 |
| 클릭 진입/종료 시 카메라 복원 | 포커스는 `focusWeight`로만 블렌드 → 베이스 포즈는 계속 `p`에서 계산되므로 복귀 = weight 0 |
| 공유 에셋·재질 | MaterialRegistry 싱글톤, 지오메트리 캐시, 셰이더 청크 공유 |
| Canvas 재생성 방지 | 앱 최상위에 Canvas 1개 고정, 챕터는 그룹 visible 토글 |
| 장면별 지연 로딩 | manifest.json의 챕터 우선순위: 현재+다음 챕터 선로딩, 2챕터 이상 떨어진 것은 dispose 후보 |
| 3D Canvas와 HTML UI 분리 | Canvas는 `position:fixed` 배경, DOM은 별도 레이어. 3D 안 텍스트(지층 각인 등)만 캔버스 |
| 화면 크기별 카메라 구도 | 타임라인 키에 `desktop`/`portrait` 두 구도 데이터, 종횡비로 보간. FOV는 수평 FOV 고정 방식 |
| 입력과 애니메이션 동기화 | 모든 메인 상태 = f(p). 시간 기반 루프(입자 등)는 p와 독립적인 장식 레이어로 분리 |

## 7. 에러 처리
| 상황 | 대응 |
|---|---|
| WebGL2 미지원 | 즉시 정적 대체 경험 |
| 컨텍스트 손실 | `webglcontextlost` → 루프 정지 + 오버레이 → `restored` 시 리소스 재업로드, 2회 실패 시 대체 경험 |
| 에셋 로딩 실패 | 재시도 2회 → 해당 챕터 저품질 폴백 에셋 → 그래도 실패 시 챕터 정지 이미지 |
| 셰이더 컴파일 실패 | 고품질 셰이더 → 기본 PBR 재질로 폴백 |
| 저성능 감지 | 품질 단계 하향 (`PERFORMANCE_STRATEGY.md`) |
