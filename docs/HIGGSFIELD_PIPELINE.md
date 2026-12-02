# HIGGSFIELD PIPELINE

> 조회 일시: 2026-12-02. **STEP 1에서는 생성 작업을 실행하지 않았다.** 아래는 카탈로그 조회와 무료 견적(estimate) 결과뿐이다.
> 견적 전후 잔액이 2,190.01 크레딧으로 동일함을 확인했다(크레딧 소모 0).

## 1. Capability Discovery

### 1.1 연결 상태
| 항목 | 결과 |
|---|---|
| 연결된 MCP 서버 | `Higgsfield` (생성 도구 포함), `Higgsfield_AI` (조회 전용: 카탈로그·잔액·워크스페이스) |
| 계정 플랜 | **Plus** |
| 잔액 | **2,190.01 크레딧** |
| 무료 무제한 생성(unlim) | 현재 **사용 불가** (`unlim.available: false`) |

### 1.2 기능별 확인 결과
"확인 방식"은 *카탈로그 메타데이터로 확인*을 뜻한다. **실제 생성 테스트는 하지 않았으므로 결과 품질은 미검증이다.**

| 기능 | 사용 가능 여부 | 근거 모델(카탈로그) | 비고 |
|---|---|---|---|
| Text-to-Image | ✅ 카탈로그 확인 | GPT Image 2.6(기본), Nano Banana Pro, Cinema Studio Image 2.5, Soul Cinema, FLUX 3, Seedream 4.5 등 | |
| Image-to-Image / 편집 | ✅ 카탈로그 확인 | GPT Image 2.6(참조 최대 16장), Nano Banana Pro(14장), FLUX 3(10장), Seedream 5.5(편집 특화), Flux Kontext | |
| Reference-based Generation | ✅ 카탈로그 확인 | 위 모델들의 `image_references`, Seedance 2.5 `omni_reference`(이미지 최대 30, 비디오 10) | 스타일 일관성 파이프라인의 핵심 |
| Text-to-Video | ✅ 카탈로그 확인 | Seedance 2.5(기본, 4–30s, 최대 4K), Cinema Studio 3.0/4.0, FLUX 3 Video, MiniMax H3, Grok Video 1.5 | |
| Image-to-Video | ✅ 카탈로그 확인 | 위 모델 대부분 `start_image` 지원 | |
| Start / End Frame Control | ✅ 카탈로그 확인 | Seedance 2.5(omni_reference 모드), Cinema Studio 3.0·4.0, FLUX 3 Video(+중간 프레임 최대 10), MiniMax H3, MAGI-2 | 전환 영상·프리비즈에 유용 |
| Camera Motion Control | ⚠️ 부분 확인 | Cinema Studio 4.0: 카메라 바디·렌즈·조리개·조명 리그·페이싱 파라미터. Genjutsu: 레퍼런스 영상의 모션 전이 | **정밀한 카메라 경로(좌표) 지정 기능은 확인되지 않음.** 프롬프트 + 레퍼런스 영상 기반으로 추정 |
| Image Upscaling | ✅ 도구 확인 | `upscale_image` (bytedance, 2K/4K) | 비용 견적은 이미지 ID가 필요해 **미확인** |
| Video Upscaling | ✅ 도구 확인 | `upscale_video` (bytedance 1080p/2K/4K, Topaz 1080p/2160p) | 사전 견적 기능 없음 → **비용 미확인** |
| Image-to-3D (GLB) | ✅ 카탈로그 확인 (요청 항목 외 추가 발견) | Meshy 7, Tripo H3.1(단일/멀티뷰), Hunyuan3D v3, SAM 3 3D | PBR 맵 옵션 존재. 실제 메시 품질 미검증 |
| Text-to-3D | ✅ 카탈로그 확인 | Meshy 6, Hunyuan 3D v3.1, Tripo | |
| Outpaint | ✅ 카탈로그 확인 | FLUX.2 Pro Outpaint | 21:9 원경 파노라마 확장에 유용 |
| 3D Jutsu (호스팅 Blender 씬) | ✅ 문서 확인 (2026-12-02 추가 조사) | `scene_builder_3d_*` — Blender 5.2 헤드리스, bpy 스크립트, **구축·편집·렌더 무료**, 작업당 약 5분, GLB/.blend 반출, PNG/JPEG/MP4 아티팩트 | **카탈로그 에셋만 임포트 가능 → 생성 메시를 들여와 정리하는 용도로는 불가.** 실사용 미검증 |
| Blender Studio (GPU 임대) | ✅ 가격 조회 | L40S 71cr/h, RTX PRO 6000 98cr/h, H100 120cr/h 등 | 초당 과금, 임대하지 않음 |
| 오디오 생성 | ✅ 카탈로그·견적 (추가 조사) | ElevenLabs Music v2.5(60초 ≈ 8.72cr), Mirelo SFX(3초 ≈ 0.75cr, "Game pipeline only" 표기), Epidemic Sound 효과음 검색 | `SOUND_DESIGN.md` |

### 1.3 견적 결과 (무료 estimate, 참조 이미지 없이 산출)
| 용도 | 모델 · 설정 | 크레딧/건 |
|---|---|---|
| 탐색용 썸네일 | GPT Image 2.6 · medium · 1K · 16:9 | **1** |
| 스타일 기준/키비주얼 | GPT Image 2.6 · high · 2K · 16:9 | **2** |
| 키비주얼 | Nano Banana Pro · 2K | **2** |
| 고해상도 키비주얼 | Nano Banana Pro · 4K | **4** |
| 시네마틱 스틸 | Cinema Studio Image 2.5 · 2K | **2** |
| 시네마틱 콘셉트 | Soul Cinema · 2K · 21:9 | **0.12** (표시 1) |
| 다중 참조 일관성 | FLUX 3 Image · 2K | **3** |
| 모션 드래프트 | Seedance 2.5 · omni_reference · 480p draft · 5s | **15** |
| 모션 테스트 | Seedance 2.5 Flash · 720p · 5s | **25** |
| 모션 테스트 | Seedance 2.5 · 720p · 5s | **35** |
| 최종 클립 | Seedance 2.5 · 1080p · 5s | **80** |
| 최종 클립 | Cinema Studio 3.0 · 1080p · 5s | **65** |
| 최종 클립 | Cinema Studio 4.0 · 1080p · 5s | **80** |
| 키프레임 보간 | FLUX 3 Video · 1080p · 5s | **40** |
| 저가 키프레임 영상 | MiniMax H3 · 2K · 5s | **10** |
| AI 3D | Hunyuan3D v3 · PBR | **15** |
| AI 3D | Tripo H3.1 · detailed · PBR | **18** |
| AI 3D | Meshy 7 · textured · PBR | **38** |

**재견적 (2026-12-02, 400cr 계획용):** GPT Image 2.6 low 1K 0.75 / high 1K 1.25 / high 2K 2 (batch 4 = 8, 할인 없음) / xhigh 2K 3.5 · Seedream 5.5 2K 1.5 · FLUX 3 1K 2 · Nano Banana Pro 1K 2 · **3D 형상 전용: Hunyuan3D Geometry 7, Tripo H3.1 detailed geometry(텍스처 없음) 12** · Tripo H3.1 standard PBR 9 · Tripo H3.1 Multiview detailed PBR 18 · Hunyuan3D PBR+face_count 19 · Meshy 7 텍스처 없음 25 · Tripo P2 standard PBR 34. 전체 단가표: `ASSET_BUDGET_PLAN.md §2`.

**주의:** ① 참조 이미지·길이·해상도가 바뀌면 실제 비용이 달라질 수 있다. ② 크레딧↔원화/달러 환산율은 이 환경에서 조회하지 않았다(PENDING). ③ 업스케일 비용 미확인.

## 2. AI Asset Production Plan — 활용 가능성 평가

| 에셋 | Higgsfield 활용 | 최종 사이트 탑재 여부 | 비고 |
|---|---|---|---|
| 세계관별 콘셉트 아트 | ◎ 핵심 용도 | ✕ (내부 검토용) | 콘셉트 선택을 돕는 비교 자료 |
| 대표 3D 공간 키비주얼 | ◎ | △ 대체 경험/OG 이미지로 사용 가능 | **아트 디렉션의 기준점** |
| 구조물 디자인 가이드 | ○ 정면/측면/디테일 시트 | ✕ | Blender 모델링 레퍼런스 |
| 조명·재질 스타일 가이드 | ◎ | ✕ | 셰이더 튜닝의 목표 이미지 |
| 장면별 키프레임 | ◎ | ✕ | 3D 프로토타입과 프레임 비교(QA 기준) |
| 시네마틱 카메라 이동 테스트 | ○ 프리비즈 | ✕ | 카메라 경로·페이싱 감 잡기. 실제 경로는 3D에서 재저작 |
| 장면 전환 영상 | △ | △ (대체 경험만) | 메인 경험에서는 실시간 전환 사용 |
| 배경 이미지/영상 | ○ 최원경 카드, 파노라마(Outpaint) | ◎ 원경 카드로 탑재 | 포그와 섞여 경계가 보이지 않게 |
| 모바일 대체 에셋 | ○ | ◎ 저사양/reduced-motion 정지 이미지 | 실제 3D 렌더 캡처가 더 일관적일 수 있음 → 비교 후 결정 |
| 3D 모델링용 시각 레퍼런스 | ◎ | ✕ | 멀티뷰 시트 → AI 3D 또는 Blender |
| AI 3D 메시 (Image-to-3D) | ○ 초안·소품 | △ 정리 후 탑재 | 리토폴로지·UV·베이크 정리가 필요할 가능성 높음. **히어로 오브젝트를 AI 메시 그대로 쓰지 않는다** |

**원칙:** AI 이미지·영상은 3D 모델이 아니다. 카메라가 통과하거나 클릭으로 탐색하는 대상은 반드시 실제 3D 지오메트리.

## 3. Visual Consistency Pipeline

```
[1] 탐색 (저가 1K)          콘셉트당 4–6장, 다양하게 → 사용자 선택
        ↓
[2] 스타일 기준 확정         Style Anchor 2–3장 (2K, high) — "이 세계는 이렇게 생겼다"
        ↓                   + 팔레트 칩, 재질 칩, 스케일 기준(사람 포함) 이미지
[3] 디자인 바이블 기록        승인된 프롬프트·시드·모델·참조 ID를 DESIGN_BIBLE에 고정
        ↓
[4] 파생 생성                모든 후속 생성은 Style Anchor를 image_references로 첨부
        ↓                   + 고정 프롬프트 블록(아래) + 장면 고유 블록
[5] 장면 키프레임             챕터별 2장(데스크톱 16:9, 모바일 9:16)
        ↓
[6] 3D 레퍼런스 시트          시그니처 오브젝트 정면/측면/상면/디테일 → AI 3D 또는 Blender
        ↓
[7] 모션 프리비즈(선택)       start/end 키프레임 → 480p 드래프트로만 검증
```

### 3.1 고정 프롬프트 블록 (STEP 1 초안 — **현행은 `HIGGSFIELD_CONCEPT_PROMPTS.md` Master v1 / Avoidance v1**)
```
[WORLD] a colossal vertical shaft cut through layered stone strata, brutalist precision,
        thin seams of light between rock layers, abandoned archive civilization
[MATERIAL] honed basalt, rough-cut limestone, oxidized bronze fittings, fine dust in air
[LIGHT] single overhead volumetric light shaft, deep falloff, no neon, no cyberpunk
[CAMERA] 35mm anamorphic feel, eye level relative to small human figure for scale
[PALETTE] {chapter palette from CREATIVE_CONCEPTS}
[NEGATIVE] no text, no logos, no people closeups, no sci-fi HUD, no lens flare spam
```
### 3.2 일관성 체크리스트 (생성물 승인 기준)
- 동일 세계관/디자인 언어: 형태 어휘(직선 절단·수평 띠)가 Style Anchor와 일치하는가
- 구조물 형태: 시그니처 오브젝트 실루엣이 레퍼런스 시트와 일치하는가
- 재질: 거칠기·반사 특성이 재질 칩과 일치하는가
- 색/조명: 챕터 팔레트 ±허용 범위(눈대중 + 히스토그램 비교)
- 스케일: 인간 스케일 기준물 대비 크기 관계가 유지되는가
- 카메라 연속성: 같은 챕터 키프레임 간 렌즈 감각·시점 높이 일관성

### 3.3 크레딧 낭비 방지 규칙
1. 새 프롬프트는 반드시 **1K 저가 모델로 먼저** 확인 → 통과한 것만 2K/4K.
2. 영상은 **480p 드래프트 → 승인 후 최종** (Seedance 2.5 draft→finalize 흐름 활용).
3. `count`(변형 수)는 탐색 단계에서만 2–4, 확정 단계에서는 1.
4. 각 배치 전에 견적(estimate) → 사용자 승인 → 생성.
5. 결과 기록: 모델·프롬프트·시드·참조 ID·비용을 `art/concepts/LOG.md`에 남겨 재생성 시 재현.

## 4. Phase 운영 (CONFIRMED 절차, 2026-12-02)
| Phase | 내용 | 승인 게이트 |
|---|---|---|
| A | 대표 콘셉트 이미지 제작·검증 (STRATA + Seeker Light) | 생성 전: 대상·모델·수량·견적 보고 → 승인 / 생성 후: 결과 선택 |
| B | 세계관·아트 디렉션 확정 (Style Anchor·팔레트·재질·키프레임·멀티뷰) | 동일 + DESIGN_BIBLE 확정 기록 |
| C | 핵심 3D 모델 생성 테스트 (STEP 2-D) | 동일 + 생성기 비교 결과 보고 |
| D | 모델 품질 검증 (`MODEL_EVALUATION_PLAN.md`, 대부분 크레딧 0) | 판정 보고 → 채택/대안 결정 |
| E | 필요한 추가 에셋 | 항목별 견적 보고 → 승인 |

- **예산: STEP 2–5 전체 최대 400cr 하드 리밋** (850cr 계획 폐기, 2026-12-02). Phase 상한(초기 기준): A 30 / B 70(제안 55) / C 120 / D 0 / E 140 / Reserve 40(제안 55).
- **모든 유료 생성 전** 목적·모델·수량·예상 크레딧·누적 사용량·남은 프로젝트 예산 보고 → 승인. Phase 상한 초과·Reserve 사용도 승인 필요. 보고 양식: `ASSET_BUDGET_PLAN.md §6`.
- 현재 유료 이미지·3D 생성은 **미승인**.
- 견적은 실제 생성 직전에 다시 받는다(참조 이미지 첨부 시 단가가 달라질 수 있음).

## 5. Higgsfield 3D 파이프라인 (CONFIRMED 방침: 적극 검토)
```
Phase C0 멀티뷰 시트(2×2 그리드 1장 → 로컬 분할, 배경 제거, 균일 조명)
   → Phase C1 생성기 비교: Hunyuan3D Geometry(7) / Tripo H3.1 detailed geometry(12) / Tripo H3.1 Multiview detailed PBR(18)
   → 승자 설정으로 나머지 히어로 소품 (형상 우선 — 재질은 프로젝트 공용 PBR로 입힘)
   → Phase D 검증 (MODEL_EVALUATION_PLAN 10개 항목)
   → 판정: 채택 / 정리 후 채택(컨테이너 Blender 스크립트) / 레퍼런스만 / 불채택(대안)
   → 공통 후처리: UV2 생성 → 라이트맵 베이크 → Meshopt + KTX2 → three.js 검증 페이지
```
- AI 3D가 특히 유리할 것으로 예상: 유기적 석재 조형물, 파손된 장비 등 **형태가 복잡하고 대칭성이 낮은 중경 소품**.
- 절차적 생성이 유리할 것으로 예상: 지층 벽, 계단·난간, CODEX 석판 등 **반복·정밀 구조물**(인스턴싱 효율이 핵심).
- 위 예상은 Phase C 결과로 검증한다.

## 6. 400cr 예산에서의 사용 범위 (CONFIRMED 원칙, 2026-12-02)
- Higgsfield 사용처: ① 콘셉트·스타일 기준·키프레임 이미지 ② 복잡·비정형 히어로 소품 3–5종의 **형상** ③ (선택) 환경음 베드.
- 사용하지 않는 곳: 반복·단순 구조물(절차적), 카메라 동선 테스트(three.js/Blender), 대체 경험 이미지(실제 씬 렌더), 영상 전반, 4K 이미지.
- 탐색 = 1K medium, 확정 = 2K high. xhigh(3.5cr)는 사용자가 요청할 때만.
- 재생성 규칙: 결과 분석(무엇이·왜 실패했는지, 프롬프트/참조/모델 중 무엇을 바꿀지) 기록 후에만 요청.
- 분류 전체: `ASSET_SOURCING_MATRIX.md`.
