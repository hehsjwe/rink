# HIGGSFIELD CONCEPT PROMPTS — Phase A (12장)

> STEP 2-A · 작성 2026-12-02 · 상태: **실행 완료 (2026-12-03, STEP 2-B, 12장 · 12cr)** — 결과·평가 `STEP_2B_REPORT.md`, 기록 `art/concepts/LOG.md`. 반복 이탈(아치·3인칭 인물·장식 기계·청록 과다)을 고치는 **v2 수정안은 STEP_2B_REPORT §9 (승인 대기)**
> 목적: "예쁜 그림"이 아니라 **실제 3D 웹사이트에서 구현 가능한 시각 목표**를 검증하는 이미지. 각 이미지는 검증할 질문 하나를 가진다.
> 프롬프트 버전: **Master v1 / Avoidance v1**. 수정 시 버전을 올리고 `art/concepts/LOG.md`에 기록.

## 0. 생성 설정 (공통)

| 항목 | 값 | 확인 |
|---|---|---|
| 모델 | **GPT Image 2.6** (`gpt_image_2_6`) | 2026-12-02 카탈로그에서 사용 가능 확인 |
| quality / resolution | **medium / 1K** | |
| 화면비 | 16:9 (챔버·데스크톱) · 9:16 (수직 낙차·모바일) · 3:4 (CODEX 형태) | 세 비율 모두 견적 동일 |
| 참조 이미지 | 없음 (첫 배치) | |
| count | 1 (이미지마다 독립 프롬프트 → `generate_image_batch` 1회, 승인 1회) | 배치 할인 없음 확인 |
| **단가** | **1cr / 장** (16:9·9:16·3:4·21:9 모두 1cr, 2026-12-02 견적) | **실행 직전 재견적** |
| **합계** | **12cr** · 누적 0 → 12 / 400 · Phase A 12 / 30 · 남은 프로젝트 예산 388 | |
| 네거티브 | GPT Image 2.6에는 별도 negative 입력이 없으므로 **Avoidance 블록을 프롬프트 끝에 문장으로 포함** | |

**최종 프롬프트 = Master v1 + 이미지별 Positive + 이미지별 Avoidance 추가분 + Avoidance v1**

## 1. Master Visual Prompt v1 (모든 이미지 공통, 영어)
```
Photorealistic cinematic still, shot like a large-format film photograph: fine natural grain,
low saturation, wide dynamic range with readable detail inside deep shadows.
World: STRATA — a colossal vertical shaft cut straight down into layered rock by a vanished
civilization that stored the light of each age inside horizontal stone strata.
Architecture is subtractive: chambers and galleries carved out of massive stone, with only
hair-thin, precisely machined pale alloy rings, rails and frames inserted into the rock.
Horizontal strata bands dominate every vertical surface; thin seams between the layers hold a
faint dormant amber glow. Edges are cut with crisp 45-degree chamfers.
Materials: weathered limestone and banded sandstone, rough and honed black basalt, oxidized
bronze, satin pale alloy. Lighting is motivated and sparse: one hero light per frame, darkness
covering most of the frame without crushing to pure black, height fog whose color shifts with
depth, dust visible only where light passes. A tiny human figure gives the scale.
```

## 2. Avoidance v1 (모든 이미지 공통)
```
Avoid: red, magenta or purple color casts; neon; cyberpunk; sci-fi spaceship panels; cubes or
voxel blocks; circuit-board patterns; coins; rockets; fantasy magic, floating runes or glowing
symbols in the air; lens flares; full-frame bloom haze; illustration, painting, concept-art
brushwork or video-game render look; readable text, letters, logos, watermarks or UI overlays;
brick or stacked-block masonry; organic blob shapes; crushed pure-black shadows.
```

---

## A. Spatial Composition — 거대한 수직 공간·구조·원근·카메라 구도

### A1 — THE BORE FROM THE RIM
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-A1-rim-descent` |
| Generation Objective | Bore 전체의 **수직 스케일과 넓음-좁음 리듬**이 한 장면에서 읽히는가. 데스크톱 오프닝 구도 검증 |
| Positive Prompt | `Standing at the rim of the Bore at dusk, looking down at a steep angle into the vast circular shaft. Concentric carved terraces step down from the rim, then the shaft drops away: ring-shaped alloy scaffolds repeat every few stories down the wall, a spiral stair clings to the stone, thin cables descend into haze. Far below, the shaft narrows into a dark throat before opening again. A single tiny human figure stands on the second terrace beside a small bronze lamp on a plinth. Cold dusk skylight falls into the shaft from above and fades with depth.` |
| Avoidance 추가 | `no city skyline, no vegetation overgrowth, no waterfalls` |
| Camera | 24mm 감각, 가장자리에서 −45°~−55° 내려다봄, 수평선 없음, 사람은 왼쪽 아래 3분할 교차점 |
| Lighting | Skyfall 7000K 청회색, 위→아래 감쇠, 깊은 곳은 어둠 |
| Material | M01 풍화 석회암 테라스, M03 청동 받침대, M04 합금 비계 |
| Aspect / Resolution | 16:9 / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 깊이가 최소 5개 레이어로 분리되어 보임 ② 비계 반복으로 높이를 셀 수 있음 ③ 사람이 1:100 이상 대비 ④ 목(좁아짐)이 보임 ⑤ 1점 투시로 3D 카메라가 재현 가능한 구도 |
| 3D 구현 메모 | 절차적 원통 + 링 비계 인스턴싱 + 안개로 재현 가능. 깊은 곳의 무한한 디테일은 안개로 대체 |

### A2 — THE CARVED STRATUM GALLERY
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-A2-carved-gallery` |
| Generation Objective | **반복 모듈(기록 감실)로 만드는 압도적 스케일**과 챔버 정지 구도(텍스트 여백 포함) 검증 |
| Positive Prompt | `Inside an immense cylindrical chamber deep underground. The entire curved wall is carved into thousands of identical shallow niches, each the height of a person, arranged in endless horizontal galleries with thin ledges, receding into haze above and below. Stepped terraces carved from honed black basalt. A slender radial bridge with a hair-thin alloy railing crosses the void toward the center; one tiny figure stands midway on it. The opposite wall dissolves into slate-grey fog. Light is very low: only a few dozen niches hold a faint warm golden afterglow, the rest are dark.` |
| Avoidance 추가 | `no statues in every niche, no books or shelves, no library furniture` |
| Camera | 35mm 감각, 챔버 중앙 근처 공중, 거의 수평(+5°), 다리가 화면을 대각선으로 가로지름, 오른쪽 30%는 어두운 여백(텍스트 영역) |
| Lighting | 기록 잔광(금빛, 일부만) + 매우 약한 위쪽 하늘빛 |
| Material | M02a/M02b 현무암, M04 합금 난간 |
| Aspect / Resolution | 16:9 / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 감실 반복이 원근으로 소실점까지 이어짐 ② 다리 위 사람으로 크기 체감 ③ 어둠 50% 이상인데 형태가 읽힘 ④ 텍스트 여백이 자연스러움 ⑤ 레퍼런스(적색 타워 숲)와 전혀 다른 인상 |
| 3D 구현 메모 | 감실 = 인스턴싱(수천), 금빛 일부 = 인스턴스별 emissive 값. 매우 적합 |

### A3 — VERTICAL DROP (MOBILE)
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-A3-vertical-drop-mobile` |
| Generation Objective | **세로 화면 전용 구도** — 수직 낙차가 모바일에서 데스크톱보다 더 강하게 작동하는지 검증 |
| Positive Prompt | `Vertical composition looking almost straight down along the wall of the Bore. A narrow spiral stair carved into the rock wall winds downward, edged by a thin alloy rail; heavy cables and an old bronze winch hang off cantilevered platforms; banded sandstone strata stream past in the foreground. Far below, the shaft vanishes into blue-grey haze with a faint glow at the bottom. A tiny human figure descends the stair in the middle third of the frame. Thin cold light falls from above, catching the dust.` |
| Avoidance 추가 | `no fisheye distortion, no tilt-shift miniature effect` |
| Camera | 24mm 감각, −70° 내려다봄, 벽이 화면 왼쪽을 크게 차지(전경), 하단 35%는 어둡게(UI 영역) |
| Lighting | 위에서 떨어지는 Skyfall, 하단은 어둠 + 바닥의 희미한 빛 |
| Material | M01 사암 밴드, M03 청동 윈치·케이블, M04 레일 |
| Aspect / Resolution | **9:16** / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 세로 화면에서 깊이가 "떨어지는" 느낌 ② 전경 벽의 시차 잠재력 ③ 하단 UI 영역 확보 ④ 데스크톱 A1과 같은 세계로 읽힘 |
| 3D 구현 메모 | 모바일 카메라 키(−60° 이상) 설계 근거. 나선 계단은 절차적 생성 |

## B. Material & Lighting — 암석·금속·에너지 재질과 시네마틱 조명

### B1 — SKYFALL THROUGH THE IRON STRATUM
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-B1-iron-skyfall` |
| Generation Objective | **정적(베이크) 조명의 목표 품질** — 위에서 떨어지는 빛이 비계를 통과하며 만드는 빛줄기·그림자 줄무늬, 사암·청동의 반응 |
| Positive Prompt | `The Iron Stratum: a tall chamber ringed with alloy scaffolding and cantilevered work platforms bolted into banded sandstone. Cold skylight from far above falls through the scaffold rings, cutting long vertical shafts of light and striped shadows across the wall. A large oxidized bronze crane head and winch with thick hanging cables sit on a platform in the midground; extinguished work lamps hang from the rails. Verdigris streaks run down from every bolt. One tiny figure stands at a platform edge.` |
| Avoidance 추가 | `no sparks, no fire, no steam` |
| Camera | 35mm, 플랫폼 높이에서 약간 올려다봄(+10°), 크레인 헤드가 중경 왼쪽, 빛줄기는 오른쪽 |
| Lighting | Skyfall 직사 + 바운스, 그림자 줄무늬 명확, 작업등은 꺼짐(아주 약한 앰버 잔열) |
| Material | M01 사암, M03 청동·철(녹청 흐름), M04 합금 비계 |
| Aspect / Resolution | 16:9 / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 빛 출처와 그림자 방향이 논리적으로 일치 ② 청동이 플라스틱처럼 보이지 않음(녹·마모 위치 논리) ③ 볼류메트릭 빛이 디테일을 가리지 않음 ④ 베이크로 재현 가능한 정적 조명 |
| 3D 구현 메모 | 라이트맵(그림자 줄무늬) + 실시간 콘 메시 빛줄기. 크레인 헤드는 Phase C 후보(HF-3D) |

### B2 — THE RECORD WALL (MATERIAL STUDY)
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-B2-record-wall-material` |
| Generation Objective | **재질 사실감 검증** — 거친 현무암 vs 연마 현무암 vs 얇은 합금 테, 챔퍼 모서리, 각인의 깊이 |
| Positive Prompt | `Close-mid view of a carved record wall in the Carved Stratum. Rough-split black basalt surrounds a grid of honed basalt slabs set flush into the rock; each slab is framed by a hair-thin satin pale alloy frame with tiny precise graduation marks. Slab faces carry fine engraved marks like an unknown script, unlit and barely visible. Crisp 45-degree chamfered edges catch a single raking light from the left, revealing micro-scratches, dust in the engravings and subtle polish wear on the slab edges.` |
| Avoidance 추가 | `no readable alphabet, no hieroglyph clichés, no gold leaf` |
| Camera | 50mm 감각, 벽과 약 30° 비스듬히, 근경 |
| Lighting | 왼쪽에서 스치는 단일 광(Seeker를 가정한 따뜻한 빛, 아직 기록 비활성) |
| Material | **M02a, M02b, M04** 중심 |
| Aspect / Resolution | 16:9 / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 세 재질이 이름으로 구분됨 ② 연마면의 하이라이트가 넓고 부드러움 vs 합금은 좁고 날카로움 ③ 각인 깊이·먼지 논리 ④ 재질 칩(Phase B)의 기준으로 쓸 수 있음 |
| 3D 구현 메모 | `MATERIAL_SYSTEM.md` M02/M04 값 튜닝 기준. 각인 = 노멀 + 기록 마스크 텍스처 |

### B3 — THE DEEP STRATUM: CRYSTAL AND RING
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-B3-deep-crystal-ring` |
| Generation Objective | **최심부 재질과 에너지 표면** — 흑요석·광물 결정·정밀 합금 링의 대비, 이음새 에너지가 "네온"이 아니라 "돌 속에서 새는 빛"으로 보이는가 |
| Positive Prompt | `The Deep Stratum, where architecture gives way to raw geology: a dark cavern of glassy obsidian and black rock with clusters of mineral crystals growing from fractures. A perfectly machined pale alloy ring, several stories tall, is bolted into the raw rock, a narrow alloy walkway threading through it. Along the fractures, a faint mineral-cyan energy seeps from inside the stone, brighter deeper down, as if light were leaking from beneath the surface. A tiny figure on the walkway. Deep blue-black fog.` |
| Avoidance 추가 | `no lava, no glowing veins like neon tubes, no alien plants` |
| Camera | 35mm, 링을 3/4 각도로, 사람은 링 아래 |
| Lighting | 광물 에너지(청록, 약) + 결정의 굴절 반짝임, 나머지 어둠 |
| Material | M05 결정, M04 합금, M06 에너지(청록), 흑요석 |
| Aspect / Resolution | 16:9 / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 정밀(합금) vs 원초(원석) 대비가 명확 ② 에너지가 돌 내부에서 새어 나오는 느낌 ③ 청록이 액센트 수준(≤ 5%)으로 절제 ④ 결정이 유리 장식품이 아니라 광물로 보임 |
| 3D 구현 메모 | 결정 굴절은 근사(프레넬 + 내부 emissive). 링·보행로는 절차적 |

## C. Seeker Light & Atmosphere — 어둠 속에서 빛이 공간과 표면에 반응하는 모습

### C1 — THE FIRST READING
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-C1-first-reading` |
| Generation Objective | **Seeker Light의 핵심 규칙(R3) 시각화** — 실제 3D 광원처럼 표면 방향·거리에 반응하는 빛, 빛 안에서만 깨어나는 기록, 빛이 지나간 자리의 잔광 |
| Positive Prompt | `Near-total darkness on a carved strata wall. A warm handheld lamp beam enters from the lower right of the frame at an angle, a soft-edged cone of 3800K light raking across the stone. Only inside the beam, fine engraved marks in the horizontal strata wake up and glow a soft gold from within the stone; just behind the beam's path a fading trail of golden afterglow lingers on marks it passed a moment ago; everywhere else the marks stay dark. The light reveals rough basalt texture, chamfered ledges and a thin alloy rail casting a sharp shadow. Dust drifts visibly inside the beam.` |
| Avoidance 추가 | `no flashlight hotspot circle with hard edge, no floating glowing letters, no magic sparkles` |
| Camera | 35mm, 벽과 40° 비스듬히, 빛 원뿔이 왼쪽 위로 뻗음 |
| Lighting | **Seeker 단독** — 주변 앰비언트 거의 없음 |
| Material | M02a/b 현무암, M04 레일, M06 기록 발광(금) |
| Aspect / Resolution | 16:9 / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 원형 그라데이션이 아니라 **비스듬한 3D 빛**(표면 기울기에 따른 밝기 차, 그림자 존재) ② 기록이 빛 안에서만, 잔광이 뒤에 ③ 금빛 발광이 절제됨 ④ 셰이더로 재현 가능한 효과 |
| 3D 구현 메모 | SpotLight + 노출 누적 셰이더 + 먼지 입자. 프로젝트의 대표 인터랙션 목표 이미지 |

### C2 — SEEKER ACROSS THE GALLERY
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-C2-seeker-gallery` |
| Generation Objective | **스케일 속 Seeker** — 거대한 갤러리에서 작은 빛 하나가 일부만 깨우는 장면. 빛의 유효 거리(가까울수록 밝고 멀수록 약함) 검증 |
| Positive Prompt | `Wide view of the Carved Stratum gallery in darkness. From a bridge in the foreground, a single warm lamp beam sweeps across the curved wall of thousands of niches. Niches close to the beam's center glow brightly gold from their engraved slabs, niches at the edge of the cone glow faintly, and the beam weakens with distance so the far niches stay dark. The beam is visible as a soft volumetric cone through floating dust. Railing shadows stretch across the near niches. The rest of the chamber recedes into slate-grey fog.` |
| Avoidance 추가 | `no spotlight from the ceiling, no stage lighting look` |
| Camera | 28mm, 다리 위 사람 어깨 너머 시점(사람 일부가 전경 실루엣), 빛이 화면 중앙→오른쪽으로 |
| Lighting | Seeker + 매우 약한 앰비언트 |
| Material | M02 현무암 감실, M04 난간, M06 기록 |
| Aspect / Resolution | 16:9 / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 거리 감쇠가 읽힘(빛이 깊이를 알려줌) ② 기록 깨어남이 빛 강도에 비례 ③ 볼륨 빔이 은은함 ④ 전경 실루엣으로 1인칭 몰입감 |
| 3D 구현 메모 | 인스턴스 감실 emissive = 빛 원뿔 안 여부 × 거리 감쇠. 볼륨 빔은 HIGH에서만 레이마칭 |

### C3 — SEEKER MEETS THE ENERGY (MOBILE)
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-C3-seeker-energy-mobile` |
| Generation Objective | **모바일 세로 구도의 Seeker** + 빛과 에너지의 상호작용(이음새 에너지가 빛 쪽으로 흐름, 결정 굴절) |
| Positive Prompt | `Vertical composition in the Deep Stratum, looking down a fractured obsidian wall. A warm lamp beam from the lower right touches a long seam between rock layers; where the beam lands, the faint mineral-cyan energy inside the seam brightens and flows toward the light, and crystals along the seam scatter small refracted glints. Above and below the beam everything falls back into blue-black darkness and fog. The lower third of the frame is calm and dark.` |
| Avoidance 추가 | `no lightning, no electric arcs, no plasma` |
| Camera | 35mm 세로, −30° 내려다봄, 이음새가 화면을 대각선으로 |
| Lighting | Seeker(따뜻함) vs 에너지(청록) — 두 색의 만남은 이 장면에서만 허용 |
| Material | 흑요석, M05 결정, M06 에너지 |
| Aspect / Resolution | **9:16** / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | ① 세로 화면에서 빛-에너지 상호작용이 명확 ② 따뜻함/차가움 대비가 과하지 않음 ③ 하단 UI 영역 확보 ④ 셰이더로 재현 가능 |
| 3D 구현 메모 | 이음새 셰이더에 Seeker 위치 입력 → 흐름 방향 편향. 결정 반짝임은 스페큘러 |

## D. Signature CODEX — 형태·디자인 탐색 (`CODEX_CONCEPTS.md` 후보 1–3)

공통 장면 설정(세 장 모두 동일 → 공정한 비교): `The Index, a vast spherical cavern at the bottom of the Bore. Dozens of faint seams run down the obsidian walls and converge toward the center like rivers of dormant light. A thin alloy observation ring circles the cavern; one tiny human figure stands on it for scale. The CODEX is half-awake: its core light leaks through gaps in a thin, controlled way.`

### D1 — CODEX: THE LEDGER
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-D1-codex-ledger` |
| Generation Objective | 후보 1의 **실루엣 독창성**과 "석판의 원" 질감 검증 |
| Positive Prompt | 공통 설정 + `At the center floats the CODEX: a sixty-meter spindle made of twelve to sixteen thin rings threaded on one vertical axis, each ring tilted at a different angle. Each ring is a circle of hundreds of standing basalt tablets held in a hair-thin alloy rim, with gaps between tablets through which a fine thread of core light shows. The rings are made of different stone from top (sandstone) to bottom (obsidian). Wide gaps between rings let the far wall show through.` |
| Avoidance 추가 | `no gyroscope, no armillary sphere, no metal gears, no clockwork` |
| Camera | 35mm, 관측 링 높이에서 약간 올려다봄, CODEX가 화면 높이의 70% |
| Lighting | 코어 빛(틈으로만) + 수렴하는 이음새 |
| Material | M01→M02→흑요석 석판, M04 테 |
| Aspect / Resolution | **3:4** / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | `CONCEPT_EVALUATION_CRITERIA.md §4` CODEX 기준 + 혼천의·기계 장치처럼 보이지 않는가 |
| 3D 구현 메모 | 석판 1종 인스턴싱 — 제작 용이성 최고 |

### D2 — CODEX: THE SPINE
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-D2-codex-spine` |
| Generation Objective | 후보 2의 **수직 실루엣**과 "판 틈으로 새는 수백 개의 빛줄" 검증 |
| Positive Prompt | 공통 설정 + `Rising from the cavern floor into the darkness above stands the CODEX: a slender double-helix spine about one hundred meters tall, thick at the base and tapering upward until it disappears. It is built from hundreds of heavy stone plates stacked along two spiraling paths, each plate separated by a finger-width gap; through every gap a thin horizontal line of core light escapes, so the whole spine reads as a column of fine glowing stripes. Thin curved alloy ribs wrap the spine at intervals. The plates near the bottom are obsidian, rising to basalt and sandstone toward the top.` |
| Avoidance 추가 | `no DNA model look, no smooth plastic spiral, no tower with windows` |
| Camera | 24mm, 관측 링에서 올려다봄(+20°), 척추가 화면 위로 빠져나감 |
| Lighting | 판 틈의 수평 빛줄 + 이음새 |
| Material | 흑요석→현무암→사암 판, M04 늑골 |
| Aspect / Resolution | **3:4** / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | 공통 CODEX 기준 + DNA·나선 계단·탑처럼 보이지 않는가, 세로 화면에서의 존재감 |
| 3D 구현 메모 | 판 1–3종 인스턴싱 + 나선 매개변수. 추천 후보 |

### D3 — CODEX: THE ROOT
| 항목 | 내용 |
|---|---|
| Asset ID | `STRATA-D3-codex-root` |
| Generation Objective | 후보 3의 **가장 독창적인 실루엣**이 "돌의 세계"와 어울리는지(유기물처럼 보이지 않는지) 검증 |
| Positive Prompt | 공통 설정 + `Hanging from the cavern ceiling is the CODEX: an enormous inverted root of stone, a single trunk splitting downward into dozens of branches and hundreds of finer tips, about seventy meters wide. Every branch is a flat twisting blade of obsidian with flowing strata grain, joined at each fork by a thin precise alloy collar. Each tip ends in a mineral crystal holding a small point of dormant light, so from below the tips read like a constellation. Seen from the observation ring, slightly below the lowest tips.` |
| Avoidance 추가 | `no tree bark, no wood, no tentacles, no chandelier with candles, no biological flesh` |
| Camera | 24mm, 관측 링에서 올려다봄(+35°), 뿌리 끝이 화면 하단~중앙, 줄기는 위로 |
| Lighting | 결정 끝의 점광 + 이음새 |
| Material | 흑요석 블레이드, M05 결정, M04 칼라 |
| Aspect / Resolution | **3:4** / 1K medium |
| Expected Credit | 1 |
| Selection Criteria | 공통 CODEX 기준 + 나무·촉수·샹들리에처럼 보이지 않는가, 제작 난이도 대비 시각 이득 |
| 3D 구현 메모 | Blender 재귀 분기 스크립트 필요 — 난이도 최상 |

---

## 3. 요약표
| ID | 영역 | 화면비 | 검증 질문 | cr |
|---|---|---|---|---|
| A1 | Spatial | 16:9 | Bore의 수직 스케일·리듬 | 1 |
| A2 | Spatial | 16:9 | 반복 모듈 스케일·챔버 구도 | 1 |
| A3 | Spatial | 9:16 | 모바일 수직 낙차 구도 | 1 |
| B1 | Material/Lighting | 16:9 | 베이크 조명 목표(Skyfall) | 1 |
| B2 | Material/Lighting | 16:9 | 현무암·합금 재질 사실감 | 1 |
| B3 | Material/Lighting | 16:9 | 최심부 결정·에너지 표면 | 1 |
| C1 | Seeker | 16:9 | 기록 노출 규칙(R3)·3D 빛 | 1 |
| C2 | Seeker | 16:9 | 스케일 속 빛·거리 감쇠 | 1 |
| C3 | Seeker | 9:16 | 모바일 Seeker·에너지 반응 | 1 |
| D1 | CODEX | 3:4 | LEDGER 실루엣 | 1 |
| D2 | CODEX | 3:4 | SPINE 실루엣 | 1 |
| D3 | CODEX | 3:4 | ROOT 실루엣 | 1 |
| **합계** | | 16:9 ×7 · 9:16 ×2 · 3:4 ×3 | **12장** | **12cr** |

## 4. 생성 후 처리
1. 12장 전부를 `CONCEPT_EVALUATION_CRITERIA.md`로 채점(사람 + 3D 구현 가능성 메모).
2. 영역별 채택안 선정, CODEX 후보 1개 선택(사용자).
3. 실패 원인 기록(프롬프트/모델/개념 중 무엇) — 분석 없이 재생성하지 않음.
4. 다음 단계(Phase A 정제 4장, high 2K, 8cr)는 선택된 이미지를 참조로 첨부해 별도 승인 요청.
