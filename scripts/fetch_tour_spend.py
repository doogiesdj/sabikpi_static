"""한국관광데이터랩에서 부여군 외지인 관광소비액·방문자 수를 받아 1인당 지출액을 계산한다.

T3(관광객 1인당 지출액) = 외지인 관광소비액(카드, 천원) × 1000 ÷ 외지인 방문자 수(연인원).
데이터랩 '지역별 관광현황' 화면이 쓰는 내부 조회(qid)를 그대로 호출한다.
결과는 data/kpi_real.csv 에 붙일 수 있는 CSV 행으로 출력한다.

    python scripts/fetch_tour_spend.py 2021 2025
"""
import json
import sys
import urllib.parse
import urllib.request

URL = "https://datalab.visitkorea.or.kr/visualize/getTempleteData.do"
SGG_CD = "44760"  # 충청남도 부여군
SOURCE_URL = "https://datalab.visitkorea.or.kr/datalab/portal/loc/getAreaDataForm.do"
QID_SPEND = "LN_04_01_008_003_02"  # 관광소비 추이_외지인 (천원)
QID_VISIT = "LN_04_01_009"  # 방문자 수(연인원) 추이, touDivCd=1 → 외지인


def query(qid: str, year: int, tab: str) -> list[dict]:
    params = {
        "qid": qid, "SGG_CD": SGG_CD, "SGG_NM": "충청남도 부여군", "sggIntgYnFlag": "N",
        "BASE_YM1": year, "BASE_YM2": year, "P_BASE_YM1": year - 1, "P_BASE_YM2": year - 1, "P_GAP": 1,
        "tabDiv": tab, "touDivCd": "1", "srchAreaDate": "4",  # 4 = 연간
    }
    req = urllib.request.Request(URL, data=urllib.parse.urlencode(params).encode(),
                                 headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=30) as res:
        return json.load(res)["list"]


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8")  # 파일로 돌려받아도 UTF-8 이 되게
    first, last = (int(a) for a in sys.argv[1:3]) if len(sys.argv) > 2 else (2021, 2025)
    for year in range(first, last + 1):
        spend = next(r["TOU_NUM"] for r in query(QID_SPEND, year, "4") if r["DPTR_REGN_NM"] == "전체")
        visit = next(r["TOU_NUM"] for r in query(QID_VISIT, year, "2") if r["BASE_YM"] == str(year))
        per = round(spend * 1000 / visit)
        note = f"외지인 관광소비 {round(spend / 1e5):,}억원(카드) ÷ 외지인 방문자 {int(visit):,}명(연인원)"
        print(f"T3,{year},{per},한국관광데이터랩 지역별 관광현황(관광소비·방문자 수·외지인),{SOURCE_URL},\"{note}\"")


if __name__ == "__main__":
    main()
