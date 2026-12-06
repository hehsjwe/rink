# STRATA 실행 안내 (한국어)

## 1. 빌드 ZIP으로 바로 보기 (권장)

`STRATA_FINAL_BUILD.zip`을 풀면 `dist/` 폴더가 나옵니다. 정적 사이트이므로 아무 정적 서버로 열면 됩니다. 파일을 더블클릭(`file://`)하면 브라우저 보안 정책 때문에 텍스처·WASM이 막히므로 서버가 필요합니다.

```bash
cd dist
python3 -m http.server 8080          # 또는: npx serve -l 8080
# 브라우저에서 http://localhost:8080
```

- 필요 조건: WebGL 2를 지원하는 최신 Chrome / Edge / Firefox / Safari(16.4+), 하드웨어 가속 켜짐.
- 처음 로딩 때 S1·S2를 먼저 만들고, S3 이하는 내려가는 동안 백그라운드에서 만듭니다(`?all`로 전부 미리 만들 수 있음).

## 2. 소스에서 실행

```bash
cd prototype/s3-slice && npm install     # 공용 S3 모듈과 에셋
cd ../strata && npm install
npm run dev                              # http://localhost:5173
npm run build && npm run preview         # 배포용 빌드 → http://localhost:4180
```

CC0 스캔 텍스처(`public/tex/*.ktx2`)는 공개 저장소에 없고 소스 ZIP/빌드 ZIP에만 들어 있습니다. 없으면 절차적 암석 맵으로 대체됩니다.

## 3. 조작

| 입력 | 동작 |
|---|---|
| 스크롤 / 스와이프 | 하강(역방향 스크롤은 같은 경로를 정확히 되돌아감). 너무 빠른 플링·장면 점프는 끊김 없이 날아가듯 이어짐 |
| 마우스 포인터 | Seeker 빛 조준 (터치: **Aim** 누른 뒤 드래그) |
| 기록 클릭/탭, `Enter` | 기록 접근(포커스) · `Esc` 또는 버튼으로 경로 복귀 |
| 오른쪽 인덱스 | 장면 점프(키보드 Tab으로 이동 가능) |
| S5 척추(Spine) 클릭 | Codex 열기 → **Wake the Codex** |
| 사운드 | **Descend**로 시작하면 소리 켜짐, **in silence**는 음소거로 시작. `M` 토글, 슬라이더로 볼륨. 사용자가 누르기 전에는 소리가 나지 않음 |
| 끝 화면 | **Return to the surface**로 처음으로 돌아감 |

## 4. 품질·옵션

| 주소 옵션 | 효과 |
|---|---|
| `?q=high` / `?q=medium` / `?q=low` | 품질 프로필. 오른쪽 위 버튼으로도 바꿀 수 있고 선택은 기억됨. Low도 구조물을 없애거나 화면을 어둡게 하지 않음(해상도·그림자 해상도·SSR·안개 샘플 수를 줄임) |
| `?bench` / `?bench=60` | **이 기기에서의 실제 성능 측정.** 전체 하강을 N초(기본 90초) 동안 자동 진행하고 장면별 평균 fps, 평균/95퍼센타일 프레임 시간, 33 ms 초과 프레임 수, GPU 이름을 표로 보여 줌. 표 아래 JSON을 복사해 보내 주시면 성능 보고서에 반영할 수 있습니다 |
| `?stats` | 프레임 시간·드로우콜 오버레이 |
| `?reduced` | 동작 줄이기(OS 설정도 따름). 장면 점프가 비행 대신 컷으로 바뀜 |
| `?all` | 모든 지층을 먼저 만들고 시작 |

## 5. 성능 측정 방법(실기기)

1. 다른 탭·앱을 닫고 전원 연결(노트북은 고성능 모드).
2. `http://…/?q=high&bench=90` 접속 → 끝나면 표가 뜸. 같은 방법으로 `?q=medium`, `?q=low`.
3. 모바일은 `?q=low&bench=90`부터.
4. 결과 JSON을 전달해 주세요. 이 프로젝트의 개발 환경에는 GPU가 없어(SwiftShader 소프트웨어 렌더링) 실기기 fps는 측정하지 못했습니다. 보고서의 수치는 모두 "미검증"으로 표시되어 있습니다.

## 6. 문제 해결

- 화면이 검게 남음: 브라우저 설정에서 하드웨어 가속을 켜고, `chrome://gpu`에서 WebGL2가 "Hardware accelerated"인지 확인.
- "graphics context was lost" 메시지: 그래픽 드라이버가 재설정된 경우로, 복구되면 자동으로 다시 로드됩니다. 반복되면 `?q=low`.
- 느림: `?q=medium` 또는 `?q=low`.
