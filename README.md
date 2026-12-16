# 부여군 분야별 KPI 대시보드

부여군(충청남도)의 6개 정책 분야 30개 핵심 성과지표(KPI)를 보여주는 정적 웹 대시보드입니다.
빌드 도구 없이 `index.html`을 브라우저로 열면 동작합니다.

바로 보기: https://doogiesdj.github.io/sabikpi_static/

- 분야: 인구·정주, 관광·역사문화, 농업·농촌, 경제·일자리·재정, 복지·보건, 환경·안전
- 차트: ECharts 5.5.1 (`vendor/echarts.min.js`)
- 지도: 행정동 경계(vuski/admdongkor, 2026.10)에서 부여군 16개 읍·면을 추출, 관광지 좌표는 OpenStreetMap Nominatim

## 데이터

| 파일 | 내용 |
|---|---|
| `data/kpi.csv`, `data/kpi_trend.csv` | 지표 정의와 2021~2025 값 (예시 값) |
| `data/kpi_real.csv` | 공개 통계로 확인한 실제 값과 출처. 있으면 예시 값을 덮어씀 |
| `data/poi_kpi.csv` | 관광지별 KPI (예시 값) |
| `data/living_monthly.csv` | 부여군 월별 생활인구(국가데이터처, 2024년 1월~) |
| `data/tourism_monthly.csv` | 2025년 월별 방문객 = 생활인구의 체류인구(`fetch_living.py`가 함께 생성) |
| `data/eupmyeon.csv`, `goodtrae_crops.csv` | 보조 차트용 예시 값 |

현재 30개 지표 모두 실제 값이며, 목표치는 예시 값입니다.

## 다시 만들기

```bash
python scripts/make_mock.py          # 예시 CSV 생성
python scripts/fetch_living.py       # 월별 생활인구·방문객 다시 받기 → data/living_monthly.csv, tourism_monthly.csv
python scripts/fetch_tour_spend.py   # T3 관광객 1인당 지출액(데이터랩 외지인 관광소비 ÷ 방문자) → kpi_real.csv 에 붙일 행 출력
python scripts/fetch_emergency_safety.py out.json   # W5 응급안전안심 대상자 목록(API 인증키: ~/.datagokr_key, 승인 후 사용) → 연도별 이용자 계산용
python scripts/build_data.py         # CSV(+ kpi_real.csv) → js/data.js
python scripts/build_geo.py <행정동 geojson>   # 경계·관광지 좌표 → js/geo.js
```
