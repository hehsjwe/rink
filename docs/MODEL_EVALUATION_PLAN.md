# MODEL EVALUATION PLAN — Higgsfield 3D 모델 품질 테스트

> 상태: **PROPOSED**. 실행 시점: **STEP 2-D** (Phase C 생성 테스트 상한 120cr → Phase D 품질 검증 0cr). 생성 전 견적 보고·사용자 승인 필수.
> 2026-12-02 개정: 400cr 하드 리밋에 맞춰 **형상(geometry) 우선 전략**으로 변경 — 돌·금속 소품은 프로젝트 공용 PBR 재질을 입히므로 AI 텍스처가 필수가 아니며, 형상 전용 생성(7–12cr)이 텍스처 포함(15–38cr)보다 저렴하고 구워진 조명 문제도 피한다. PBR 지원 항목은 텍스처 포함 설정 1회로 평가한다.
> 방침(CONFIRMED): Higgsfield 3D 품질이 충분하면 적극 활용, 부족하면 Blender·절차적·외부 에셋·하이브리드 대안 제안.

## 1. 테스트 대상 생성기 (카탈로그·견적 확인, 품질 미검증)

| 생성기 | 입력 | 주요 옵션 | 견적 |
|---|---|---|---|
| Tripo H3.1 Image→3D | 이미지 1장 | 텍스처/PBR, detailed geometry·texture, face_limit, quad, auto_size | 18cr (detailed+PBR) |
| Tripo H3.1 Multiview→3D | 2–4 시점 | 동일 | 미견적 |
| Hunyuan3D v3 | 1–4 시점 | PBR, face_count 4만–150만, LowPoly 모드 | 15cr (PBR) |
| Meshy 7 Image→3D | 이미지 1장 | 텍스처·PBR, 리메시, quad/triangle, polycount 100–30만, ultra_mode | 38cr (textured+PBR) |
| Meshy 6 / Hunyuan 3D v3.1 Text→3D | 텍스트 | PBR | 미견적 |
| Tripo P2 Image→3D | 이미지 1장 | `delight`(구운 조명 제거), UV 익스포트, quad | 미견적 |

## 2. 테스트 오브젝트 (STRATA 기준 후보)
| # | 대상 | 성격 | 이유 |
|---|---|---|---|
| T1 | 산업 시대 장비(윈치/크레인 헤드) | 하드서피스 | 기계적 정밀도·베벨·대칭 테스트 |
| T2 | 고대 시대 석조 조형물(제단/석상 파편) | 유기적 석재 | AI 3D가 강할 것으로 예상되는 영역 |
| T3 | CODEX 코어 유물(클라이맥스 내부) | 복잡한 단일 히어로 | 최고 품질 요구 오브젝트에서의 한계 확인 |
| T4 | (선택) 파손된 기계-석재 복합 파편 | 혼합 | 재활용 변형(파손·스케일) 잠재력 |

> CODEX 석판 모듈처럼 단순·반복 형태는 **생성 대상에서 제외**하고 절차적으로 만든다(`ASSET_SOURCING_MATRIX.md`).

입력 이미지: Phase B에서 확정한 Style Anchor 기반 **단독 오브젝트 정면/멀티뷰 이미지**(배경 제거, 균일 조명).

## 3. 평가 항목과 측정 방법

| # | 항목 | 측정 방법 (도구) | 통과 기준 (PROPOSED) |
|---|---|---|---|
| 1 | **Geometry Quality** | 3시점(정면·측면·45°) 실루엣을 입력 이미지와 오버레이 비교, 표면 노이즈·뭉개진 모서리 육안 평가 (Blender 렌더) | 주관 4/5 이상, 의도된 하드 엣지가 녹지 않음 |
| 2 | **Topology** | 비다양체 엣지, 뒤집힌 노멀, 퇴화 삼각형, 떠 있는 조각 수 (Blender bmesh 스크립트) | 퇴화·비다양체 0 또는 자동 수정 가능 |
| 3 | **Polygon Count** | 삼각형 수, 데시메이트(meshoptimizer/Blender) 후 실루엣 보존율 | 역할별 예산 내: 히어로 ≤ 100k, 중경 소품 ≤ 20k, 모바일 LOD ≤ 8k (보존율 육안 4/5) |
| 4 | **UV Mapping** | UV 겹침 비율, 텍셀 밀도 균일도, UV 공간 활용률, 이음새 가시성, **UV2(라이트맵용) 존재 여부** | 겹침 ≤ 2%(미러 제외), UV2는 Blender에서 생성 가능하면 통과 |
| 5 | **Texture Resolution** | 맵 해상도, 예상 화면 크기 대비 유효 텍셀 밀도, **알베도에 구워진 그림자/하이라이트 여부** | 2K 이상 또는 재질 교체 가능, 구운 조명이 심하면 감점 |
| 6 | **PBR Material Support** | baseColor/normal/roughness/metallic 존재, 값 범위(금속 0/1 이진성), glTF 재질 확장 | 최소 baseColor+normal+ORM, 또는 프로젝트 공용 재질로 교체 가능 |
| 7 | **Model Scale** | 바운딩 박스 실측(m), 피벗·축 방향(+Y up), `auto_size` 결과 일관성 | 기준 스케일 대비 ±5% 내로 정규화 가능 |
| 8 | **Visual Consistency** | 프로젝트 조명 리그·공용 재질 적용 후 Style Anchor와 나란히 비교, 다른 생성 모델 간 일관성 | 주관 4/5, "같은 세계"로 읽힘 |
| 9 | **Three.js Compatibility** | glTF Validator 오류 0, GLTFLoader 로딩, Meshopt/KTX2 압축 후 재로딩, 재질 수/드로우콜 (Playwright 테스트 페이지 스크린샷) | 오류 0, 압축 후 시각 차이 없음 |
| 10 | **Mobile Rendering Performance** | 압축 후 파일 크기, GPU 텍스처 메모리, 삼각형·드로우콜, 390×844 에뮬레이션 프레임타임(상대 비교) + 실기기 `?debug` | 소품당 ≤ 1.5MB(GLB+KTX2), 모바일 예산(`PERFORMANCE_STRATEGY §3`) 내 |

## 4. 테스트 절차
```
Phase C (생성)                                        Phase D (검증, 크레딧 0 — 로컬 도구)
──────────────                                        ──────────────────────────────────
C0  입력 멀티뷰 시트 4장 (GPT Image 2.6 high 2K, 8cr)  D1  glTF Validator + gltf-transform inspect
C1  T1 1개를 3개 설정으로 비교 (37cr):                 D2  Blender 헤드리스 토폴로지·UV 스크립트
    Hunyuan3D Geometry 7 / Tripo H3.1 detailed         D3  Blender 3시점 실루엣 비교 렌더
    geometry 12 / Tripo H3.1 Multiview detailed PBR 18 D4  three.js 테스트 페이지(공용 조명·재질) 스크린샷
C2  결과 보고 → 승자 설정 선택(사용자 승인)            D5  압축 후 용량·메모리 측정
C3  나머지 히어로 소품 3종을 승자 설정으로 (21–54cr)
C4  분석 후 표적 재생성 ≤1회 (≤18cr) — Phase C 합계 66–117cr / 상한 120
    Meshy 7(25–38cr)은 C1 두 계열 모두 불합격 시에만, Reserve 승인 후
                                                       D6  평가표 작성 → 판정
```

## 5. 판정과 대안

| 판정 | 조건 | 다음 행동 |
|---|---|---|
| **채택 (as-is)** | 10개 항목 모두 통과 | 압축 후 바로 사용 |
| **정리 후 채택** | 형태(1,8) 통과, 기술 항목(2–7) 일부 미달 | Blender 스크립트: 데시메이트·리메시·UV2·재질 교체·라이트맵 베이크 |
| **레퍼런스로만 사용** | 형태는 좋으나 메시 품질 불량 | Blender에서 리토폴로지/재모델링, 노멀 베이크 소스로 활용 |
| **불채택** | 형태(1) 또는 일관성(8) 미달 | ① 절차적 모델링 ② Blender 직접 모델링 ③ CC0/유료 외부 모델(라이선스 확인) ④ 하이브리드(AI 디테일 + 절차적 기본형) |

결과는 `docs/` 내 평가 보고서(STEP 2 산출물)로 정리하고, 측정하지 않은 항목은 "미측정"으로 표기한다.
