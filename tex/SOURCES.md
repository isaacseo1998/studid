# 텍스처 출처와 이용 조건 (2026-12-28 내려받음)
NASA 자료는 일반적으로 저작권이 없어 상업 이용이 가능하다. 다만 NASA 로고 사용, NASA의 보증·후원으로 보이게 하는 표시는 금지된다. https://www.nasa.gov/nasa-brand-center/images-and-media/

| 파일 | 원본 | 내려받은 곳 | 가공 |
|---|---|---|---|
| day.jpg | Blue Marble Next Generation | NASA GIBS WMS, 레이어 BlueMarble_NextGeneration | 4096x2048 |
| night.jpg | Black Marble (VIIRS, 2016) | NASA GIBS WMS, 레이어 VIIRS_Black_Marble | 4096x2048 |
| relief.jpg | ASTER GDEM Greyscale Shaded Relief (NASA/METI) | NASA GIBS WMS, 레이어 ASTER_GDEM_Greyscale_Shaded_Relief | 2048x1024 회색조 |
| clouds.jpg | Blue Marble clouds (cloud_combined_8192), NASA Goddard / Reto Stöckli | eoimages.gsfc.nasa.gov 원본의 web.archive.org 보관본 | 4096x2048 회색조 |

표기: "Imagery: NASA Earth Observatory / NASA GIBS. ASTER GDEM is a product of NASA and METI."
확인 필요: 구름 지도는 NASA 페이지의 개별 이용 문구를 확인하지 못했고 NASA 일반 지침을 근거로 했다.
| moon.jpg | LRO LROC 달 색상 지도 (CGI Moon Kit), NASA SVS 4720 / Arizona State University | https://svs.gsfc.nasa.gov/4720 | 2048x1024. 오로라·루멘의 바탕 지형으로 색을 바꿔 사용 |

## lumen.webp
루멘 표면 지도(높이·광물색·수계). `scripts/bake-lumen.mjs` 가 고정 시드 수학 노이즈로 직접 생성한다(외부 자료 없음). `node bake-lumen.mjs` 후 `ffmpeg -i tex/lumen.png -lossless 1 tex/lumen.webp`.

## graphics-v3
lumen.webp는 scripts/bake-lumen.mjs의 연속 능선 높이장으로 다시 만들었다. 오로라 우주선은 GLSL로 직접 그렸다. 새 외부 자료 없음. day.jpg, relief.jpg, night.jpg는 바꾸지 않았다.
