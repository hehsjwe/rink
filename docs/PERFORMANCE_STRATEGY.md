# PERFORMANCE STRATEGY

> 상태: **PROPOSED**. 아래 수치는 **목표/예산이며 측정 결과가 아니다.** 실제 성능은 STEP 3 프로토타입에서 측정 후 보고한다.
> 원칙: 품질을 무조건 낮추지 않는다. 먼저 "같은 그림을 더 싸게" 만드는 기법(베이크·인스턴싱·압축)을 쓰고, 그 다음에 품질 단계를 조정한다.

## 1. 품질 프로파일

| 항목 | **HIGH** (데스크톱 dGPU / Apple M 시리즈) | **BALANCED** (일반 노트북 iGPU, 최신 플래그십 폰) | **LOW** (구형 폰, 저전력) |
|---|---|---|---|
| DPR 상한 | min(devicePixelRatio, 2) | 1.5 | 1.0 (필요 시 0.85) |
| 안티에일리어싱 | MSAA 4x (WebGL2 렌더타깃) 또는 SMAA | SMAA | FXAA 또는 없음 |
| 후처리 | N8AO + Bloom + DOF + LUT + Grain | Bloom(저해상도) + LUT + Vignette | LUT + Vignette만 |
| 라이트 샤프트 | 레이마칭 볼륨(저해상도 버퍼 + 업샘플) | 노이즈 콘 메시 | 정적 콘 메시 |
| 실시간 그림자 | Seeker Light 1개, 2048 shadow map | Seeker Light 1024 | 없음(Seeker는 그림자 없이 조명만) |
| Seeker Light 볼륨 빔 | 저해상도 레이마칭 | 노이즈 콘 메시 | 콘 메시(정적 노이즈) |
| Record Reveal 셰이더 | 노이즈 가장자리 + 잔광 | 동일(노이즈 1옥타브 감소) | 잔광 생략 |
| 오디오 | 전 레이어 + 위치화 | 동일 | 드론 합성 단순화(오실레이터 수 감소) |
| 지층 인스턴스 밀도 | 100% | 70% | 45% + 원거리 병합 메시 |
| CODEX 석판 수 | 800 | 500 | 300 |
| 입자 | 30k | 12k | 5k |
| 텍스처 | KTX2 2K | KTX2 2K(원경 1K) | KTX2 1K |
| 라이트맵 | 2K | 2K | 1K |
| 프레임 목표 | 60fps 근접 | 60fps(데스크톱) / 30–60fps(폰) | 30fps 안정 |

### 프로파일 결정 흐름
1. 부팅: `detect-gpu` 티어 + 화면 크기 + `navigator.hardwareConcurrency` + 저전력 힌트 → 초기 프로파일.
2. 런타임: 2초 창의 프레임타임 p90 감시(drei `PerformanceMonitor`).
   - 목표 미달이 3초 이상 → 한 단계 하향 (먼저 DPR → 후처리 → 밀도 순).
   - 여유가 10초 이상 → 한 단계 상향(최대 초기 프로파일까지).
   - 히스테리시스로 진동 방지, 하향은 챕터 전환 암전 구간에 적용해 눈에 띄지 않게.
3. 사용자 수동 설정(선택): 설정 패널에서 고정 가능.

## 2. 기법별 적용 계획

| 기법 | 적용 | 대상 / 효과 |
|---|---|---|
| Instanced Rendering | ✅ 필수 | 지층 세그먼트, 계단, 석판, 입자 → draw call 수천→수십 |
| Geometry & Material Reuse | ✅ | MaterialRegistry, 지오메트리 캐시. 동일 셰이더 프로그램 공유로 컴파일 시간 감소 |
| Level of Detail | ✅ | 장비·조형물 LOD0/1/2, 지층은 거리별 세그먼트 밀도 |
| Frustum Culling | ✅ 기본 + 인스턴스 청크 단위 | 인스턴스 메시를 챕터·구역 청크로 분할해 바운딩 기반 컬링 가능하게 |
| Texture Compression | ✅ 필수 | KTX2(Basis): 컬러=ETC1S, 노멀/라이트맵=UASTC. GPU 메모리 약 1/4~1/6 |
| GLB/glTF Optimization | ✅ | gltf-transform: dedup, prune, weld, quantize |
| Draco / Meshopt | ✅ **Meshopt 우선** | 디코딩이 빠르고 애니메이션 호환. Draco는 정적 대형 메시만 비교 후 결정 |
| KTX2 / Basis | ✅ | 위와 동일 |
| Lazy Loading | ✅ | 챕터 매니페스트: 현재+다음 챕터 선로딩 |
| Progressive Loading | ✅ | ① 셸(텍스트·로딩) ② CH0 저해상도 ③ CH0 고해상도 + CH1 ④ 나머지 백그라운드 |
| Adaptive DPR | ✅ | 프로파일 + 런타임 조정 |
| Draw Call Optimization | ✅ | 인스턴싱·재질 병합·텍스처 아틀라스(UI 3D 요소) |
| GPU Memory Management | ✅ | `renderer.info.memory` 감시, 챕터 2개 이상 떨어진 리소스 dispose, KTX2 사용 |
| Resource Disposal | ✅ | dispose 유틸(geometry/material/texture/render target), 라우트·포커스 종료 시 검증 |
| 셰이더 사전 컴파일 | ✅ (추가) | 로딩 중 `renderer.compile()`로 첫 진입 끊김(셰이더 컴파일 히치) 방지 |
| 렌더 일시정지 | ✅ (추가) | 탭 비활성·화면 밖일 때 루프 정지, 정지 프레임에서 렌더 생략(on-demand 구간) |

## 3. 예산 (PROPOSED 목표)

| 지표 | 데스크톱 HIGH | 모바일 BALANCED |
|---|---|---|
| 프레임타임 p95 | ≤ 16.7ms (근접 목표) | ≤ 22ms |
| Draw calls / 프레임 | ≤ 150 | ≤ 80 |
| 삼각형 / 프레임(가시) | ≤ 1.5M | ≤ 400k |
| GPU 텍스처 메모리 | ≤ 300MB | ≤ 120MB |
| 초기 전송량(첫 상호작용까지) | ≤ 4MB | ≤ 2.5MB |
| 전체 에셋 총량 | ≤ 25MB | ≤ 12MB(모바일 변형) |
| 첫 3D 프레임까지 | ≤ 3s (빠른 회선) | ≤ 4s (4G 가정) |
| 메인 스레드 Long task | 스크롤 중 50ms 초과 0건 목표 | 동일 |

## 4. 품질과 성능 충돌 시 판단 원칙
충돌이 발생하면 다음 형식으로 사용자에게 보고하고 결정을 받는다.
```
[충돌] 무엇이 / 어디서 (측정값)
[원인] 
[대안] A: … (품질 차이: …) / B: … (품질 차이: …)
[추천] 
```
우선순위: **조명 품질(베이크) > 밀도·스케일 > 후처리 > 입자**. 즉 성능이 부족하면 입자·후처리부터 줄이고 베이크 조명과 오브젝트 밀도는 마지막까지 지킨다.

## 5. 측정 방법
- `?debug` HUD: FPS, 프레임타임 그래프, draw calls, 삼각형, 텍스처 수/메모리.
- Playwright + Chrome DevTools Protocol 트레이스로 스크롤 자동 재생 중 프레임타임 수집(헤드리스 GPU 특성상 절대값은 참고용, **회귀 비교용**).
- 실제 기기 측정: 사용자 보유 기기(데스크톱 1대 + 휴대폰 1대 이상)에서 `?debug` 수치 수집 — **사용자 협조 필요**.
