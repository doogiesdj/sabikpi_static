"""국가데이터처 「시군구별 생활인구」에서 부여군 월별 생활인구를 받아 data/living_monthly.csv 로 저장한다.

생활인구 = 주민등록인구 + 체류인구 + 외국인. 2024년 1월부터 월별로 공표된다.
출처 화면: https://data.mods.go.kr/nowcast/popul_living_gender.do?initId=30

같은 자료의 체류인구(부여군에 살지 않고 그 달에 3시간 이상 머문 사람)로
관광 화면의 월별 관광객(data/tourism_monthly.csv)도 함께 만든다.

사용법: python scripts/fetch_living.py  (그다음 python scripts/build_data.py)
"""
import csv
import http.cookiejar
import json
import urllib.request
from collections import defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "living_monthly.csv"
TOURISM_OUT = ROOT / "data" / "tourism_monthly.csv"

BASE = "https://data.mods.go.kr/nowcast"
PAGE = f"{BASE}/popul_living_gender.do?initId=30"
API = f"{BASE}/popul/living/get-gender.do"
BUYEO = "4476000000"
FIRST_YEAR = 2024
TOTAL_GENDER = "004000"  # 성별 '계'
TYPES = {"계": "total", "주민등록인구": "registered", "체류인구": "staying", "외국인": "foreign"}
TIMEOUT_SEC = 30
MONTHS_PER_YEAR = 12
# 월별 관광객 차트에 표시할 축제(연도별, 개최 월 → 축제명). 새 연도가 되면 여기에 추가한다.
FESTIVALS = {
    2025: {7: "서동연꽃축제", 10: "백제문화제"},  # 7.4~7.6 / 10.3~10.12
}


def make_opener() -> urllib.request.OpenerDirector:
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    opener.addheaders = [("User-Agent", "Mozilla/5.0"), ("Referer", PAGE)]
    opener.open(PAGE, timeout=TIMEOUT_SEC).read()  # 세션 쿠키를 받는다
    return opener


def fetch(opener: urllib.request.OpenerDirector) -> list[dict]:
    today = date.today()
    periods = [f"{y}{m:02d}" for y in range(FIRST_YEAR, today.year + 1) for m in range(1, 13)]
    body = {
        "agencys": [BUYEO], "periods": periods, "stdYmSort": "asc",
        "items": [{"key": TOTAL_GENDER, "title": "계", "col": "tot"}],
        "agencyCds": [], "colAxis": [], "rowAxis": [], "sqlType": "", "orderBys": [], "areaTypes": [], "pcols": [],
        "assayPrevMonthYn": "N", "assayPrevYearYn": "N", "assayColData": "Y", "assayColRate": "Y",
    }
    req = urllib.request.Request(API, data=json.dumps(body).encode("utf-8"), method="POST",
                                 headers={"Content-Type": "application/json; charset=UTF-8", "X-Requested-With": "XMLHttpRequest"})
    with opener.open(req, timeout=TIMEOUT_SEC) as res:
        text = res.read().decode("utf-8")
    try:
        data = json.loads(text)
    except json.JSONDecodeError as err:
        raise SystemExit(f"생활인구 응답이 JSON 이 아닙니다(사이트 구조가 바뀌었을 수 있음): {text[:200]}") from err
    if not isinstance(data, list):
        raise SystemExit(f"예상과 다른 응답 형식입니다: {str(data)[:200]}")
    return data


def to_rows(data: list[dict]) -> list[dict]:
    by_month: dict[str, dict] = defaultdict(dict)
    for r in data:
        col = TYPES.get(r.get("populTypeNm"))
        if r.get("genderCd") == TOTAL_GENDER and col:
            by_month[r["stdYm"]][col] = int(r["pcnt"])
    rows = [{"ym": ym, **vals} for ym, vals in sorted(by_month.items()) if len(vals) == len(TYPES)]
    if not rows:
        raise SystemExit("부여군 생활인구 값을 하나도 받지 못했습니다.")
    return rows


def write_tourism(rows: list[dict]) -> None:
    """체류인구가 열두 달 모두 있는 가장 최근 연도로 월별 관광객(만명)을 쓴다."""
    by_year: dict[int, list[dict]] = defaultdict(list)
    for r in rows:
        by_year[int(r["ym"][:4])].append(r)
    full = [y for y, ms in by_year.items() if len(ms) == MONTHS_PER_YEAR]
    if not full:
        print("열두 달이 다 찬 연도가 없어 tourism_monthly.csv 는 그대로 둡니다.")
        return
    year = max(full)
    events = FESTIVALS.get(year, {})
    with open(TOURISM_OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["month", "visitors", "event"])
        for r in sorted(by_year[year], key=lambda x: x["ym"]):
            month = int(r["ym"][4:])
            w.writerow([month, round(r["staying"] / 10000, 1), events.get(month, "")])
    print(f"wrote {TOURISM_OUT} ({year}년 체류인구 기준{'' if events else ', 축제 표시 없음: FESTIVALS 에 연도 추가 필요'})")


def main() -> None:
    rows = to_rows(fetch(make_opener()))
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["ym", *TYPES.values()], lineterminator="\n")
        w.writeheader()
        w.writerows(rows)
    print(f"wrote {OUT} ({len(rows)}개월: {rows[0]['ym']}~{rows[-1]['ym']})")
    write_tourism(rows)


if __name__ == "__main__":
    main()
