# STEP 3+ P1/P2 — 외부 에셋·도구 출처 및 라이선스 기록

> 작성 2026-12-04 · 범위: S3 "The Carved Stratum" (`prototype/s3-slice`) · 유료 크레딧 사용 0

## 1. 외부 스캔 텍스처 (CC0)

| 용도 | 에셋 | 제공처 / URL | 제작자 | 라이선스 | 실측 크기 | 받은 해상도 |
|---|---|---|---|---|---|---|
| 벽 — 단단한 층(hard beds) | **Rock 022** (`Rock022`) | ambientCG — https://ambientcg.com/view?id=Rock022 | ambientCG (개별 작성자 표기 없음), 사진측량, 공개 2019-09-28 | CC0 1.0 | 공개 치수 없음 → 엽층 두께에서 **2.0 m**로 설정 | 2K JPG |
| 벽 — 무른 층(soft beds) | **Cliff Side** (`cliff_side`) | Poly Haven — https://polyhaven.com/a/cliff_side | James Ray Cock(촬영), Jenelle van Heerden(처리), Dario Barresi(촬영) | CC0 1.0 | **1.83 m** (공개값) | 2K JPG + disp PNG |
| 통로·바닥 | **Rocks Ground 09** (`rocks_ground_09`) | Poly Haven — https://polyhaven.com/a/rocks_ground_09 | Rob Tuytel | CC0 1.0 | **3.0 m** (공개값) | 2K JPG + disp PNG |

후보로 내려받아 비교만 하고 쓰지 않은 것(1K 미리보기): ambientCG Rock023, Ground108, Poly Haven old_sandstone_02, dry_ground_rocks, rock_ground_02.
쓰지 않은 이유: KB-03/04/05의 수평 층리·회베이지 색과 맞지 않음(블록형 사암, 너무 붉은 흙, 자갈 크기 부적합).

### 원본 체크섬 (SHA-256, 받은 그대로)

```
c802bd88398cb2b180984beeef474a04b95e9cd6241f8bd313621757131c9b6d  Rock022/Rock022_2K-JPG_Color.jpg
6405d0a40613ab2d088cc2940f0476cd6dd65d065e0c50b4e6b677a5bbfe6001  Rock022/Rock022_2K-JPG_Displacement.jpg
c8f6bd493b7e5cda5ee9324d876a75643d8e871cbfa4390eb61c1e430a2b3823  Rock022/Rock022_2K-JPG_NormalGL.jpg
70434fd383656c65091c9d4cbe4978f43a8f77fbd6404a7d1c1d34ae1ede99b7  Rock022/Rock022_2K-JPG_Roughness.jpg
7bf226ffcda5b76b4dd3f222789375b5d54a03851b208eed7d810ec5c9236434  Rock022/Rock022_2K-JPG_AmbientOcclusion.jpg
b14568e5ccb4f6aae646df2e3afcc35768e818a78c246e93e0374230147bf2a5  Rock022_2K.zip
bc6f92d72eb6383ecc3a1094ed9f5b37efb36ccf83cf29699bb5990e6775afee  cliff_side_diff_2k.jpg
eec5c0bb3daa1ad72f0f9c1d19caf78e84dfedcf3283b35b5a5dcf163718025f  cliff_side_nor_gl_2k.jpg
7fd4f6d289b1b44c812533eaea7802e640dda55070b9746025a9d33117a1bd1f  cliff_side_rough_2k.jpg
1eece16c4b89c4acc5e2d3e66cf1b34403e8404f75630df227a854f735c495cd  cliff_side_ao_2k.jpg
be974eb7ef5ecb17be1a574c8cadf09d47794983cacc0c27e953bbe47dedfd6f  cliff_side_disp_2k.png
cf93419edfeb18b8d1d82b033d8dd5010d5b7dceb996d9871471fefeea3cca87  rocks_ground_09_diff_2k.jpg
34fb9d9aca12ac7cdca6d4ddc491c7fe17b82bf641c7be129a922677d5dc51e8  rocks_ground_09_nor_gl_2k.jpg
b358eea0dc64be90a494c9cb5bf03d673e699cb53c6bbc0b57c51ef12b322ea2  rocks_ground_09_rough_2k.jpg
d61cd5b7639894173ad7cb5e81c302891e56365e52dbfc36ed888423923bd0cd  rocks_ground_09_ao_2k.jpg
8506ff8d2397307218ed7e3b51b7bf76def7ad3f1cfb0c1135851a4a0be0c564  rocks_ground_09_disp_2k.png
```

### 가공 (`tools/prep_scans.py` → `tools/encode_ktx2.mjs`, 일괄: `tools/build_scans.sh`)

- **색 보정(선형광)**: 픽셀별 밝기 변화는 유지하고 재질 평균색만 KB 실측값으로 이동, 색편차는 줄임.

| 재질 | 목표 색도 (R,G,B / 밝기) | 평균 밝기 | 색편차 유지 | 감마 |
|---|---|---|---|---|
| Rock022 | (1.12, 0.99, 0.85) | 0.30 | 0.8 | 0.95 |
| Cliff Side | (1.20, 0.965, 0.76) — 원본 (1.88, 0.81, 0.30)의 주황을 녹슨 갈색으로 | 0.25 | 0.35 | 0.95 |
| Rocks Ground 09 | (1.07, 0.99, 0.89) | 0.19 | 0.7 | 1.0 |

  참고 실측: KB-03 벽 (1.18, 0.97, 0.79), KB-05 (1.00, 1.01, 0.88).
- **채널 묶음**: C맵 = RGB 알베도(sRGB) + A 높이 / N맵 = RG 노멀 XY(OpenGL) + B 거칠기 + A AO. 벽은 1×2 아틀라스(아래 = Rock022, 위 = Cliff Side).
- **KTX2 (Basis Universal)**: 색 = ETC1S(sRGB, 품질 230), 데이터 = UASTC + Zstandard(RDO 1.0). 밉맵 포함.

| 파일 | 크기 | 사용 |
|---|---|---|
| `wall_c_2k.ktx2` | 2,762 KB | 데스크톱 |
| `wall_c_1k.ktx2` | 770 KB | 터치 기기 |
| `wall_n_1k.ktx2` | 2,616 KB | 데스크톱 |
| `wall_n_512.ktx2` | 655 KB | 터치 기기 |
| `floor_c_2k.ktx2` | 1,673 KB | 데스크톱 |
| `floor_c_1k.ktx2` | 459 KB | 터치 기기 |
| `floor_n_1k.ktx2` | 1,305 KB | 데스크톱 |
| `floor_n_512.ktx2` | 323 KB | 터치 기기 |

  2K 데이터맵(RDO 3)은 10.4 MB라 채택하지 않음. 터치 기기는 데이터맵을 512로 내려 모바일 다운로드를 줄였다(폰 화면에서 1 m당 256 px면 화면 해상도를 넘음).

### 공개 저장소 처리

- CC0이므로 법적으로는 공개 가능하지만, **사용자 공개 업로드 승인 전까지 `public/tex/*.ktx2`는 `.gitignore`로 제외**했다. 원본 JPG/PNG/ZIP도 저장소에 없다(스크래치 폴더에만 존재).
- 저장소에는 재현 스크립트와 이 기록만 있다. 누구나 위 URL에서 받아 `bash tools/build_scans.sh <2K 폴더> <작업 폴더>`로 같은 파일을 만들 수 있다.
- 비공개 Artifact에는 올리지 못했다. Artifact 호스트가 `.ktx2`·`.glb`·`.bin`을 받지 않아서 Artifact는 v4(STEP 3+)로 남아 있다. 처리 방법은 사용자 결정 사항이다(보고서 §7).
- KTX2 파일이 없으면 런타임이 기존 자체 생성 WebP 세트로 자동 복귀한다(`rockSet: 'gen'`).

## 2. 외부 도구·런타임 코드

| 이름 | 버전 | 라이선스 | 용도 | 저장소 포함 |
|---|---|---|---|---|
| `ktx2-encoder` (npm) | 0.6.0 | MIT | Node에서 Basis Universal KTX2 인코딩 | devDependency(코드만) |
| `pngjs` (npm) | 7.0.0 | MIT | 인코더용 PNG 디코더 | devDependency |
| Basis Universal 트랜스코더 (`basis_transcoder.js/.wasm`, three.js 0.170 배포본) | three 0.170 | Apache-2.0 | 브라우저에서 KTX2 해제 | `public/basis/` 포함 |
| Blender | 5.3.0 (linux-x64, download.blender.org) | GPL-3.0 (도구로만 사용, 산출물은 우리 것) | AO 베이크, 잔해 모델링·베이크 | 미포함(스크래치 폴더 설치) |

설치 제약(정직하게 기록): GitHub Releases(KTX-Software `toktx`)는 프록시가 403으로 막음, `pyktx` 휠 빌드 실패, apt 패키지 없음 → npm `ktx2-encoder`로 대체. Blender는 CPU 헤드리스로 동작(GPU 없음).

## 3. 자체 제작 산출물 (저장소에 커밋 가능)

| 파일 | 내용 | 생성 |
|---|---|---|
| `public/bake/ao.bin`, `ao.json` | S3 전체 암석 지오메트리의 정점별 AO (Cycles, 64 샘플, 거리 2.5 m) | `tools/export_geo.ts` → `tools/blender_ao_bake.py` |
| `public/debris/debris.glb` | 잔해 키트 6종(슬래브 3, 블록 2, 파편 1) × LOD0/LOD1, 재질 없음 | `tools/blender_debris.py` |
| `public/debris/debris_nao.ktx2` | 잔해 아틀라스: RG 노멀(고→저 베이크) + B AO, 1024×512 UASTC, 336 KB | 같은 스크립트 + `encode_ktx2.mjs` |

잔해 키트는 외부 메시·이미지를 전혀 쓰지 않았다. 형태는 Blender 안에서 절차적으로 만들었다(평면 파쇄 절단, 복셀 리메시, 노이즈/보로노이 침식, 슬래브 엽층 홈). 텍스처 색은 런타임에 벽 스캔 세트를 그대로 쓴다.
