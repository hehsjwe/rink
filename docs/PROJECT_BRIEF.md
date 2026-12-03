# PROJECT BRIEF

> 프로젝트 코드명: **rink** (저장소명 기준) · 세계관: **STRATA** (+ Seeker Light)
> 문서 기준일: 2026-12-03 · 현재 단계: **STEP 2-B 콘셉트 12장 생성·검토 완료 / 사용자 확인 및 STEP 2-C 승인 대기** (크레딧 12/400, 웹사이트 구현 미시작)

## 1. 목적
고퀄리티 3D 웹 기술과 디자인 구현을 **연습**하기 위한 독창적 시네마틱 인터랙티브 3D 웹 경험. 실제 기업·제품 홍보가 아니며, 단순한 3D 기술 데모가 아닌 **시네마틱 경험** 자체가 목표다.

## 2. 확정 사항 (CONFIRMED — 사용자)
| 항목 | 내용 |
|---|---|
| Purpose | 고퀄리티 3D 웹 기술 및 디자인 구현 연습 |
| Reference | QUAI NETWORK 레퍼런스 영상 — 원리만 참고, 복제 금지, **원본·프레임은 내부 분석용만(저장소·배포본 제외), 최종 웹사이트 에셋으로 사용 금지** |
| Repository | **웹사이트 완성까지 공개(Public) 유지, 완성 후 비공개 전환 예정** (사용자 결정 2026-12-03). 제3자 레퍼런스·API Key·인증 정보는 업로드 금지. 새 에셋은 공개·사용 권한 확인 후 포함. 저장소 삭제·강제 푸시·이력 변경은 승인 없이 하지 않음 |
| World | **A. STRATA** 기본 + B. HADAL CHOIR의 **마우스 기반 조명 인터랙션** 결합 |
| Experience Core | 거대한 수직 지하 공간, 압도적 구조물, 지층에 저장된 기록, 신비로운 에너지, 어두운 공간 |
| Interaction | Scroll = 깊숙이 하강 · Mouse = 구조물에 빛이 반응 · Click = 카메라 접근 + 세부 탐색 |
| Detail Look | 세부 색상·재질·구조물 형태·공간 구성은 **STEP 2 시각 검증으로 확정 (PENDING)** |
| Priority | Visual Fidelity First — Cinematic Composition, Environmental Scale, Spatial Depth, High-quality Geometry, Realistic Materials, Lighting & Shadows, Camera Choreography, Motion Quality, Interactive Lighting, Visual Consistency (사용성·안정성 유지) |
| Platform | Desktop + Mobile (검증 기준 1440×900, 390×844 — 기준 해상도는 PROPOSED) |
| Language | **English** (사이트 기본 언어) |
| Sound | **포함** — 깊이 환경음, 구조물 저주파 진동음, 오브젝트 활성화음, 장면 전환음 / 사용자 입력 이후 활성화 / 음소거 기능 |
| Dev Environment | Claude Code |
| AI Asset Tool | Higgsfield (Plus 플랜, 이미지·영상·3D·오디오 생성 카탈로그 확인) |
| Asset Budget | **STEP 2–5 전체 최대 400 크레딧 하드 리밋** (다 쓸 필요 없음). **확정 배분 A 30 / B 55 / C 120 / D 0 / E 140 / Reserve 55** — 배분 승인일 뿐, 모든 유료 생성은 개별 승인 |
| Asset Workflow | Phase A 콘셉트 → B 스타일 기준·키프레임 → C 3D 생성 테스트 → D 품질 검증(무료 도구) → E 추가 핵심 에셋. **모든 유료 생성 전 목적·모델·수량·예상 크레딧·누적 사용량·남은 예산 보고 후 승인.** Phase 초과·Reserve 사용도 승인 필요. 현재 유료 생성 미승인 |
| Cost Strategy | 크레딧 절감은 품질이 아닌 제작 방식으로 — Higgsfield는 핵심 에셋에만, 반복 구조물은 절차적, 복잡한 3D는 소량 생성 후 Blender 수정·재활용 |
| 3D Environment | **CPU 헤드리스 Blender = 기본 제작·수정 환경 (승인)**. 유료 GPU 대여 미승인 |
| STEP 2 Structure | 2-A World-Building & Art Direction → 2-B Concept Image & Keyframe → 2-C Storyboard, Camera & Motion → 2-D Core 3D Asset Generation & Validation (하위 단계별 승인) |
| Higgsfield 3D | 적극 검토, 품질 충분 시 적극 활용, 부족 시 대안 제안 |
| Workflow | 5단계 분할, 단계별 사용자 승인 후 진행 |

## 3. 제안 상태 (PROPOSED — 승인 대기)
| 항목 | 내용 | 문서 |
|---|---|---|
| 에셋 제작 방식 분류 | 절차적·Blender·CC0·Higgsfield | `ASSET_SOURCING_MATRIX.md` |
| 레퍼런스 잔존 이슈 | 저장소 비공개 전환 → GitHub 지원 요청 | `REFERENCE_CONTENT_STATUS.md` |
| STEP 2-A 계획 | 세계 규칙·공간·챕터·아트 디렉션 + Phase A 12+4장 | `STEP_2A_PLAN.md` |

## 4. 제작 단계
| STEP | 내용 | 상태 |
|---|---|---|
| 1 | Reference Analysis, Creative Direction & Technical Planning | ✅ **승인** |
| 2 | Art Direction, Storyboard & Visual Asset Production | 작업 프롬프트 대기 |
| 3 | Core 3D Scene Prototype | 대기 |
| 4 | Full Website & Interaction Implementation | 대기 |
| 5 | Visual Polish, QA & Performance Optimization | 대기 |

## 5. 성공 정의 (PROPOSED)
- 레퍼런스와 나란히 놓았을 때 **완성도는 같은 리그, 세계는 완전히 다름**.
- 스크롤·마우스(조명)·클릭이 각각 세계관 안에서 의미를 가진다.
- 1440×900과 390×844에서 각각을 위해 연출된 구도.
- `QUALITY_CRITERIA.md` 14개 항목 + 사운드 기준 통과.

## 6. 문서 지도
| 문서 | 내용 |
|---|---|
| `STEP_2B_REPORT.md` | **STEP 2-B 결과 보고 — 먼저 읽을 것** (콘셉트 12장 평가·CODEX 비교·구현성) |
| `STEP_2A_REPORT.md` | STEP 2-A 결과 보고 |
| `WORLD_BUILDING.md` | 세계 규칙·역사·Seeker의 의미·경험 이야기 |
| `SPATIAL_DESIGN.md` | Bore 구조·스케일 체계·지층별 건축·구도 |
| `CODEX_CONCEPTS.md` | CODEX 후보 3종 |
| `LIGHTING_DESIGN.md` | 조명 계층·장면별 리그·베이크/실시간 |
| `MATERIAL_SYSTEM.md` | 재질 M01–M07 + 공통 재질 스택 |
| `ART_DIRECTION.md` | 무드·컬러 토큰·타이포·UI |
| `VISUAL_DNA.md` | 고정 시각 기준·일관성 전략 |
| `HIGGSFIELD_CONCEPT_PROMPTS.md` | Phase A 12장 프롬프트(생성 미승인) |
| `CONCEPT_EVALUATION_CRITERIA.md` | 콘셉트 이미지 평가 기준 |
| `STEP_2A_PLAN.md` | STEP 2-A 계획 |
| `ASSET_BUDGET_PLAN.md` | **400cr 예산 계획 (현행)** |
| `ASSET_SOURCING_MATRIX.md` | 에셋별 제작 방식(절차적/Blender/CC0/Higgsfield) |
| `REFERENCE_CONTENT_STATUS.md` | 레퍼런스 노출 점검·해결 방법 |
| `STEP_01_FINALIZATION.md` | STEP 1 확정 보고 (예산 항목은 400cr 계획으로 대체됨) |
| `STEP_01_REPORT.md` | STEP 1 분석 요약 보고 |
| `DESIGN_BIBLE.md` | 원칙·결정 기록·미확인 문제 (기준 문서) |
| `REFERENCE_ANALYSIS.md` | 레퍼런스 장면 분해·품질 해체 |
| `CREATIVE_CONCEPTS.md` | 세계관 후보 3종(STRATA 선정) |
| `INTERACTION_DESIGN.md` | Scroll / Seeker Light / Click · 상태머신 |
| `SOUND_DESIGN.md` | 사운드 레이어·활성화 UX·소스·예산 |
| `RENDERING_STRATEGY.md` | 실시간 vs 사전렌더 배정 |
| `TECH_ARCHITECTURE.md` | 스택·모듈·디렉터리·데이터 흐름 |
| `BLENDER_ENVIRONMENT.md` | Blender 대안 비교·실측·추천 |
| `ASSET_PRODUCTION_PLAN.md` | 에셋 목록(A–F) |
| `HIGGSFIELD_PIPELINE.md` | 기능 확인 결과·일관성 파이프라인 |
| `MODEL_EVALUATION_PLAN.md` | Higgsfield 3D 모델 테스트 계획 |
| `PERFORMANCE_STRATEGY.md` | 품질 프로파일·예산 |
| `QUALITY_CRITERIA.md` | 검증 프레임워크 |
| `RISK_REGISTER.md` | 위험 요소 |
| (내부 전용) `/private/reference/` | 레퍼런스 프레임 시트 — 제3자 콘텐츠, gitignore 처리, 저장소·배포본 미포함 |
