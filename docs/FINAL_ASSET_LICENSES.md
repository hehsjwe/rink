# STRATA — 최종 에셋·라이선스 목록 (FINAL)

작성: 2026-12-06 · 대상: `prototype/strata` 최종 빌드(STRATA_FINAL_BUILD.zip)와 소스 백업(STRATA_FINAL_SOURCE.zip)

이 문서는 최종 빌드에 실제로 들어가는 파일과 그 출처·라이선스를 정리한다. 이번 STEP 5~7에서는 유료 크레딧을 쓰지 않았다(승인 0 cr, 사용 0 cr, 프로젝트 누적 24.5/400 cr 그대로). 새로 내려받은 외부 에셋도 없다.

## 1. 빌드에 포함되는 외부 에셋

| 파일(빌드 경로) | 원본 | 출처 | 작성자 | 라이선스 | 비고 |
|---|---|---|---|---|---|
| `tex/wall_*.ktx2` (단단한 층) | Rock 022 | ambientCG — https://ambientcg.com/view?id=Rock022 | ambientCG | CC0 1.0 | 2K JPG → 그레이딩·패킹 → KTX2(UASTC/ETC1S) |
| `tex/wall_*.ktx2` (무른 층) | Cliff Side | Poly Haven — https://polyhaven.com/a/cliff_side | James Ray Cock, Jenelle van Heerden, Dario Barresi | CC0 1.0 | 동일 파이프라인 |
| `tex/floor_*.ktx2` | Rocks Ground 09 | Poly Haven — https://polyhaven.com/a/rocks_ground_09 | Rob Tuytel | CC0 1.0 | 동일 파이프라인 |
| `basis/basis_transcoder.{js,wasm}` | Basis Universal transcoder | three.js 배포본(examples/jsm/libs/basis) | Binomial LLC | Apache-2.0 | KTX2 디코딩용 |

CC0이므로 재배포·상업 이용·출처 표기 의무가 없다. 다만 저장소가 공개 상태이므로 `public/tex/*.ktx2`는 계속 `.gitignore`로 제외했고, 빌드 ZIP에만 들어간다(STEP 3+ 결정 유지). 원본 JPG/PNG/ZIP과 체크섬 기록은 `docs/STEP_3PLUS_ASSETS.md`에 있다.

## 2. 자체 제작 에셋(프로젝트 소유)

| 파일 | 만든 방법 | 비고 |
|---|---|---|
| `bake/ao.bin`, `bake/ao.json` | Blender(헤드리스, CPU)로 S3 실제 지오메트리의 정점 AO를 베이크 | STEP 3+ P2-a |
| `debris/debris.glb`, `debris/debris_nao.ktx2` | Blender 스컬프트 → 하이→로우 베이크(잔해 키트) | STEP 3+ P2-b |
| 모든 지형·건축·철골·볼트·주랑·헤드프레임·권양기 건물·현무암 기둥·볼트(Index) 선반·석판 | TypeScript 절차적 생성(`prototype/strata/src/scenes/*`, `prototype/s3-slice/src/world/*`) | 런타임 생성, 별도 파일 없음 |
| 하늘(노을·구름), 대기, 광주, Seeker 빔, 에너지 선 | GLSL 셰이더 | 런타임 생성 |
| 사운드 전체(바람, 저음 드론, 철재 울림, 물방울, 모래, 차임, 포커스·웨이크·엔딩 화음, 리버브) | Web Audio API 절차적 합성(`src/audio.ts`) | 오디오 파일 없음 |
| 피트 등불 헤일로 텍스처 | 런타임 Canvas 2D 그라디언트 | 파일 없음 |

## 3. 코드 의존성

| 패키지 | 버전 | 라이선스 |
|---|---|---|
| three | 0.170.0 | MIT |
| vite(빌드 전용, 번들에 미포함) | 5.4.11 | MIT |
| typescript(빌드 전용) | 5.6.3 | Apache-2.0 |

웹 폰트는 쓰지 않는다(시스템 세리프/산세리프 스택). 외부 CDN·API 호출도 없다.

## 4. 빌드·저장소에 넣지 않는 것

- **KB 키프레임(STRATA-KB-01~07)**: 내부 레퍼런스(STEP 2 Higgsfield 생성, 24.5 cr). 저장소에 커밋한 적 없음(`art/concepts/**/originals/` gitignore). 빌드에도 없음. KB가 들어간 비교 시트는 로컬 전용으로만 전달.
- 원본 스캔 이미지(JPG/PNG/ZIP), 고해상도 중간 파일.
- API 키·환경변수: 프로젝트에 존재하지 않음.

## 5. 이번 단계에서 검토만 하고 쓰지 않은 유료 도구(비용 기록만)

| 후보 | 예상 효과 | 비용 | 무료 대안(실제 사용) |
|---|---|---|---|
| Higgsfield 3D/이미지 생성(헤드프레임·권양기 모델, 하늘 HDR) | 실루엣 디테일, 사진 같은 하늘 | 모델당 수~수십 cr(승인 0 cr이라 미사용) | 절차적 지오메트리 + 셰이더 구름 하늘 |
| Megascans/Fab 스캔 | 현무암 주상절리 사실감 | 무료지만 웹 공개 재배포 금지 조건 → 사용 불가 | 절차적 주상절리 + CC0 스캔 셰이더 |
| 상용 사운드 라이브러리 | 녹음 기반 공간음 | 유료 | Web Audio 절차적 합성 |
| 클라우드 GPU 렌더(데모 1080p 실시간 녹화) | 실 GPU 실시간 영상 | 유료 | SwiftShader 프레임 단위 렌더(속도 제약, 보고서에 명시) |
